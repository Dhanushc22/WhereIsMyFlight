/**
 * Global Airport Database with IATA codes
 * Contains major airports worldwide for autocomplete
 */
export const AIRPORTS = [
  // India
  { code: 'BLR', name: 'Bangalore', fullName: 'Kempegowda International Airport', country: 'India' },
  { code: 'BOM', name: 'Mumbai', fullName: 'Chhatrapati Shivaji Maharaj International Airport', country: 'India' },
  { code: 'DEL', name: 'Delhi', fullName: 'Indira Gandhi International Airport', country: 'India' },
  { code: 'MAA', name: 'Chennai', fullName: 'Chennai International Airport', country: 'India' },
  { code: 'HYD', name: 'Hyderabad', fullName: 'Rajiv Gandhi International Airport', country: 'India' },
  { code: 'CCU', name: 'Kolkata', fullName: 'Netaji Subhas Chandra Bose International Airport', country: 'India' },
  { code: 'GOI', name: 'Goa', fullName: 'Goa International Airport', country: 'India' },
  { code: 'COK', name: 'Kochi', fullName: 'Cochin International Airport', country: 'India' },
  { code: 'AMD', name: 'Ahmedabad', fullName: 'Sardar Vallabhbhai Patel International Airport', country: 'India' },
  { code: 'PNQ', name: 'Pune', fullName: 'Pune Airport', country: 'India' },
  
  // UAE & Middle East
  { code: 'DXB', name: 'Dubai', fullName: 'Dubai International Airport', country: 'UAE' },
  { code: 'AUH', name: 'Abu Dhabi', fullName: 'Abu Dhabi International Airport', country: 'UAE' },
  { code: 'DOH', name: 'Doha', fullName: 'Hamad International Airport', country: 'Qatar' },
  { code: 'RUH', name: 'Riyadh', fullName: 'King Khalid International Airport', country: 'Saudi Arabia' },
  { code: 'JED', name: 'Jeddah', fullName: 'King Abdulaziz International Airport', country: 'Saudi Arabia' },
  { code: 'BAH', name: 'Bahrain', fullName: 'Bahrain International Airport', country: 'Bahrain' },
  { code: 'KWI', name: 'Kuwait', fullName: 'Kuwait International Airport', country: 'Kuwait' },
  { code: 'MCT', name: 'Muscat', fullName: 'Muscat International Airport', country: 'Oman' },
  
  // Europe
  { code: 'LHR', name: 'London', fullName: 'Heathrow Airport', country: 'UK' },
  { code: 'LGW', name: 'London Gatwick', fullName: 'Gatwick Airport', country: 'UK' },
  { code: 'CDG', name: 'Paris', fullName: 'Charles de Gaulle Airport', country: 'France' },
  { code: 'FRA', name: 'Frankfurt', fullName: 'Frankfurt Airport', country: 'Germany' },
  { code: 'MUC', name: 'Munich', fullName: 'Munich Airport', country: 'Germany' },
  { code: 'AMS', name: 'Amsterdam', fullName: 'Schiphol Airport', country: 'Netherlands' },
  { code: 'MAD', name: 'Madrid', fullName: 'Adolfo Suárez Madrid-Barajas Airport', country: 'Spain' },
  { code: 'BCN', name: 'Barcelona', fullName: 'Barcelona-El Prat Airport', country: 'Spain' },
  { code: 'FCO', name: 'Rome', fullName: 'Leonardo da Vinci-Fiumicino Airport', country: 'Italy' },
  { code: 'MXP', name: 'Milan', fullName: 'Milan Malpensa Airport', country: 'Italy' },
  { code: 'ZRH', name: 'Zurich', fullName: 'Zurich Airport', country: 'Switzerland' },
  { code: 'VIE', name: 'Vienna', fullName: 'Vienna International Airport', country: 'Austria' },
  { code: 'IST', name: 'Istanbul', fullName: 'Istanbul Airport', country: 'Turkey' },
  { code: 'ATH', name: 'Athens', fullName: 'Athens International Airport', country: 'Greece' },
  { code: 'CPH', name: 'Copenhagen', fullName: 'Copenhagen Airport', country: 'Denmark' },
  { code: 'OSL', name: 'Oslo', fullName: 'Oslo Airport', country: 'Norway' },
  { code: 'ARN', name: 'Stockholm', fullName: 'Stockholm Arlanda Airport', country: 'Sweden' },
  { code: 'BER', name: 'Berlin', fullName: 'Berlin Brandenburg Airport', country: 'Germany' },
  { code: 'LCA', name: 'Larnaca', fullName: 'Larnaca International Airport', country: 'Cyprus' },
  { code: 'ADB', name: 'Izmir', fullName: 'Adnan Menderes Airport', country: 'Turkey' },
  
  // USA
  { code: 'JFK', name: 'New York', fullName: 'John F. Kennedy International Airport', country: 'USA' },
  { code: 'LGA', name: 'New York LaGuardia', fullName: 'LaGuardia Airport', country: 'USA' },
  { code: 'LAX', name: 'Los Angeles', fullName: 'Los Angeles International Airport', country: 'USA' },
  { code: 'ORD', name: 'Chicago', fullName: "O'Hare International Airport", country: 'USA' },
  { code: 'MIA', name: 'Miami', fullName: 'Miami International Airport', country: 'USA' },
  { code: 'SFO', name: 'San Francisco', fullName: 'San Francisco International Airport', country: 'USA' },
  { code: 'SEA', name: 'Seattle', fullName: 'Seattle-Tacoma International Airport', country: 'USA' },
  { code: 'BOS', name: 'Boston', fullName: 'Logan International Airport', country: 'USA' },
  { code: 'DFW', name: 'Dallas', fullName: 'Dallas/Fort Worth International Airport', country: 'USA' },
  { code: 'ATL', name: 'Atlanta', fullName: 'Hartsfield-Jackson Atlanta International Airport', country: 'USA' },
  { code: 'LAS', name: 'Las Vegas', fullName: 'Harry Reid International Airport', country: 'USA' },
  { code: 'IAD', name: 'Washington DC', fullName: 'Washington Dulles International Airport', country: 'USA' },
  
  // Asia Pacific
  { code: 'SIN', name: 'Singapore', fullName: 'Singapore Changi Airport', country: 'Singapore' },
  { code: 'HKG', name: 'Hong Kong', fullName: 'Hong Kong International Airport', country: 'Hong Kong' },
  { code: 'NRT', name: 'Tokyo', fullName: 'Narita International Airport', country: 'Japan' },
  { code: 'HND', name: 'Tokyo Haneda', fullName: 'Tokyo Haneda Airport', country: 'Japan' },
  { code: 'ICN', name: 'Seoul', fullName: 'Incheon International Airport', country: 'South Korea' },
  { code: 'BKK', name: 'Bangkok', fullName: 'Suvarnabhumi Airport', country: 'Thailand' },
  { code: 'KUL', name: 'Kuala Lumpur', fullName: 'Kuala Lumpur International Airport', country: 'Malaysia' },
  { code: 'CGK', name: 'Jakarta', fullName: 'Soekarno-Hatta International Airport', country: 'Indonesia' },
  { code: 'MNL', name: 'Manila', fullName: 'Ninoy Aquino International Airport', country: 'Philippines' },
  { code: 'PEK', name: 'Beijing', fullName: 'Beijing Capital International Airport', country: 'China' },
  { code: 'PVG', name: 'Shanghai', fullName: 'Shanghai Pudong International Airport', country: 'China' },
  { code: 'CAN', name: 'Guangzhou', fullName: 'Guangzhou Baiyun International Airport', country: 'China' },
  
  // Australia & New Zealand
  { code: 'SYD', name: 'Sydney', fullName: 'Sydney Kingsford Smith Airport', country: 'Australia' },
  { code: 'MEL', name: 'Melbourne', fullName: 'Melbourne Airport', country: 'Australia' },
  { code: 'BNE', name: 'Brisbane', fullName: 'Brisbane Airport', country: 'Australia' },
  { code: 'PER', name: 'Perth', fullName: 'Perth Airport', country: 'Australia' },
  { code: 'AKL', name: 'Auckland', fullName: 'Auckland Airport', country: 'New Zealand' },
  
  // Africa
  { code: 'CAI', name: 'Cairo', fullName: 'Cairo International Airport', country: 'Egypt' },
  { code: 'JNB', name: 'Johannesburg', fullName: 'OR Tambo International Airport', country: 'South Africa' },
  { code: 'CPT', name: 'Cape Town', fullName: 'Cape Town International Airport', country: 'South Africa' },
  { code: 'NBO', name: 'Nairobi', fullName: 'Jomo Kenyatta International Airport', country: 'Kenya' },
  { code: 'ADD', name: 'Addis Ababa', fullName: 'Addis Ababa Bole International Airport', country: 'Ethiopia' },
  
  // Canada
  { code: 'YYZ', name: 'Toronto', fullName: 'Toronto Pearson International Airport', country: 'Canada' },
  { code: 'YVR', name: 'Vancouver', fullName: 'Vancouver International Airport', country: 'Canada' },
  { code: 'YUL', name: 'Montreal', fullName: 'Montréal-Pierre Elliott Trudeau International Airport', country: 'Canada' },
  
  // South America
  { code: 'GRU', name: 'São Paulo', fullName: 'São Paulo-Guarulhos International Airport', country: 'Brazil' },
  { code: 'GIG', name: 'Rio de Janeiro', fullName: 'Rio de Janeiro-Galeão International Airport', country: 'Brazil' },
  { code: 'MEX', name: 'Mexico City', fullName: 'Mexico City International Airport', country: 'Mexico' },
  { code: 'BOG', name: 'Bogotá', fullName: 'El Dorado International Airport', country: 'Colombia' },
  { code: 'LIM', name: 'Lima', fullName: 'Jorge Chávez International Airport', country: 'Peru' },
  { code: 'EZE', name: 'Buenos Aires', fullName: 'Ministro Pistarini International Airport', country: 'Argentina' },
];

/**
 * Search airports by query string
 * @param {string} query - Search query (city name, airport code, or country)
 * @param {number} limit - Maximum number of results
 * @returns {Array} Matching airports
 */
export const searchAirports = (query, limit = 10) => {
  if (!query || query.trim().length < 2) return [];
  
  const searchTerm = query.trim().toUpperCase();
  
  const matches = AIRPORTS.filter(airport => {
    return (
      airport.code.startsWith(searchTerm) ||
      airport.name.toUpperCase().includes(searchTerm) ||
      airport.fullName.toUpperCase().includes(searchTerm) ||
      airport.country.toUpperCase().includes(searchTerm)
    );
  });
  
  // Sort: exact code matches first, then city name matches
  matches.sort((a, b) => {
    if (a.code === searchTerm) return -1;
    if (b.code === searchTerm) return 1;
    if (a.name.toUpperCase().startsWith(searchTerm)) return -1;
    if (b.name.toUpperCase().startsWith(searchTerm)) return 1;
    return 0;
  });
  
  return matches.slice(0, limit);
};

/**
 * Get airport by IATA code
 * @param {string} code - IATA airport code
 * @returns {Object|null} Airport object or null
 */
export const getAirportByCode = (code) => {
  return AIRPORTS.find(airport => airport.code === code.toUpperCase()) || null;
};

/**
 * Convert city name or partial input to IATA code
 * @param {string} input - City name, airport code, or search term
 * @returns {string} IATA airport code
 */
export const convertToIATACode = (input) => {
  if (!input) return '';
  
  const cleanInput = input.trim().toUpperCase();
  
  // If already a 3-letter IATA code, return it
  if (cleanInput.length === 3 && /^[A-Z]{3}$/.test(cleanInput)) {
    return cleanInput;
  }
  
  // Search for matching airport
  const matches = searchAirports(input, 1);
  if (matches.length > 0) {
    return matches[0].code;
  }
  
  // Return as-is if no match (API will handle the error)
  return cleanInput;
};
