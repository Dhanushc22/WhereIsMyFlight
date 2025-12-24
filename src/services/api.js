import axios from 'axios';
import { API_BASE_URL, FLIGHT_API_KEY, FLIGHT_API_URL } from '../utils/constants';
import { convertToIATACode } from '../utils/airports';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor (for future JWT token integration)
apiClient.interceptors.request.use(
  (config) => {
    // Future: Add JWT token to headers
    // const token = await getStoredToken();
    // if (token) {
    //   config.headers.Authorization = `Bearer ${token}`;
    // }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Server responded with error status
      console.error('API Error:', error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('Network Error:', error.message);
    } else {
      console.error('Error:', error.message);
    }
    return Promise.reject(error);
  }
);

/**
 * Get flight information by flight number using real-time API
 * @param {string} flightNumber - Flight number (e.g., AI203, EK512)
 * @returns {Promise} Flight data
 */
export const getFlightByNumber = async (flightNumber) => {
  if (!FLIGHT_API_KEY || FLIGHT_API_KEY === 'YOUR_API_KEY_HERE' || FLIGHT_API_KEY.includes('replace')) {
    throw new Error('Please add your API key to constants.js\n\nGet free key from:\nhttps://aviationstack.com/');
  }

  try {
    console.log('Tracking flight:', flightNumber);
    
    const response = await axios.get(FLIGHT_API_URL, {
      params: {
        access_key: FLIGHT_API_KEY,
        flight_iata: flightNumber,
        limit: 1,
      },
      timeout: 10000,
    });

    if (!response.data || !response.data.data || response.data.data.length === 0) {
      throw new Error(`Flight ${flightNumber} not found\n\nPlease check:\n• Flight number is correct\n• Flight is scheduled today\n• Use IATA code (e.g., AI203, EK512)`);
    }

    const flight = response.data.data[0];
    
    // Transform to app format
    return {
      flightNumber: flight.flight.iata || flight.flight.number,
      flightId: flight.flight.icao || '',
      airlineCode: flight.airline.iata,
      airlineName: flight.airline.name,
      aircraftCode: flight.aircraft?.registration || '',
      departure: flight.departure.iata,
      departureCity: flight.departure.airport,
      arrival: flight.arrival.iata,
      arrivalCity: flight.arrival.airport,
      departureTime: flight.departure.scheduled,
      arrivalTime: flight.arrival.scheduled,
      departureTerminal: flight.departure.terminal,
      arrivalTerminal: flight.arrival.terminal,
      gate: flight.departure.gate,
      status: flight.flight_status,
      airlineColor: getAirlineColor(flight.airline.iata),
    };
  } catch (error) {
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        throw new Error('Invalid API key\n\nPlease check your API key in constants.js');
      } else if (status === 403) {
        throw new Error('API quota exceeded\n\nFree tier: 500 requests/month\nUpgrade at aviationstack.com');
      }
    } else if (error.request) {
      throw new Error('Network error\n\nCheck your internet connection');
    }
    throw error;
  }
};

/**
 * Search flights between origin and destination
 * Uses real-time flight data API - NO MOCK DATA
 * @param {string} origin - Departure city or IATA code
 * @param {string} destination - Arrival city or IATA code
 * @returns {Promise<Array>} Array of flight data
 */
export const searchFlights = async (origin, destination) => {
  // Check if API key is configured
  if (!FLIGHT_API_KEY || FLIGHT_API_KEY === 'YOUR_API_KEY_HERE' || FLIGHT_API_KEY.includes('replace')) {
    throw new Error('Please add your API key to constants.js\n\nGet free key from:\nhttps://aviationstack.com/');
  }

  try {
    // Convert city names to IATA codes
    const originCode = convertToIATACode(origin);
    const destCode = convertToIATACode(destination);
    
    console.log('Fetching flights from API:', { origin: originCode, destination: destCode });
    
    // Make request to flight API
    // Note: Free tier doesn't support date filtering, returns all scheduled flights
    const response = await axios.get(FLIGHT_API_URL, {
      params: {
        access_key: FLIGHT_API_KEY,
        dep_iata: originCode,
        arr_iata: destCode,
        flight_status: 'scheduled',
        limit: 100, // Increased to get more flights across different dates
      },
      timeout: 10000,
    });

    // Check if we got valid data
    if (!response.data || !response.data.data || response.data.data.length === 0) {
      throw new Error(`No flights found from ${originCode} to ${destCode}\n\nTry:\n• Different route (e.g., LHR to JFK)\n• Check airport codes\n• Try tomorrow's date`);
    }

    // Transform API response to our app format
    const flights = response.data.data.map((flight) => ({
      flightNumber: flight.flight.iata || flight.flight.number,
      flightId: flight.flight.icao || '',
      airlineCode: flight.airline.iata,
      airlineName: flight.airline.name,
      aircraftCode: flight.aircraft?.registration || '',
      departure: flight.departure.iata,
      departureCity: flight.departure.airport,
      arrival: flight.arrival.iata,
      arrivalCity: flight.arrival.airport,
      departureTime: flight.departure.scheduled,
      arrivalTime: flight.arrival.scheduled,
      departureTerminal: flight.departure.terminal,
      arrivalTerminal: flight.arrival.terminal,
      gate: flight.departure.gate,
      status: flight.flight_status,
      airlineColor: getAirlineColor(flight.airline.iata),
    }));

    console.log(`Found ${flights.length} real flights from API`);
    return flights;
  } catch (error) {
    // Handle different error types
    if (error.response) {
      const status = error.response.status;
      if (status === 401) {
        throw new Error('Invalid API key\n\nPlease check your API key in constants.js');
      } else if (status === 403) {
        throw new Error('API quota exceeded\n\nFree tier: 500 requests/month\nUpgrade at aviationstack.com');
      } else if (status === 404) {
        throw new Error('Invalid airport codes\n\nUse 3-letter IATA codes (e.g., BLR, DXB)');
      }
    } else if (error.request) {
      throw new Error('Network error\n\nCheck your internet connection');
    }
    
    throw error;
  }
};

/**
 * Get airline brand color based on airline code
 * @param {string} airlineCode - IATA airline code
 * @returns {string} Hex color code
 */
const getAirlineColor = (airlineCode) => {
  const colors = {
    'LH': '#FFA500', 'FR': '#0066FF', 'LX': '#E30613',
    'TK': '#C70A0C', 'BA': '#075AAA', 'AF': '#002157',
    'KL': '#00A1DE', 'EK': '#D71921', 'AA': '#0078D2',
    'UA': '#0032A0', 'DL': '#003A70', '6E': '#FF6B00',
    'AI': '#D71921', 'SG': '#FFD100', 'UK': '#003F87',
  };
  return colors[airlineCode] || '#0066CC';
};

// Export axios instance for custom requests
export default apiClient;
