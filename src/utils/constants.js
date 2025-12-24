// API Configuration
// Using AviationStack API directly (no backend needed)
export const API_BASE_URL = 'https://api.aviationstack.com/v1';

// Flight API Configuration
// Get your free API key from: https://aviationstack.com/
// Sign up for free and get 500 requests/month
export const FLIGHT_API_KEY = 'd956b4bae4d63981567a4add1e4fa8e1'; // TODO: Add your AviationStack API key
export const FLIGHT_API_URL = 'https://api.aviationstack.com/v1/flights';

// Flight Status Constants
export const FLIGHT_STATUS = {
  ON_TIME: 'On Time',
  DELAYED: 'Delayed',
  CANCELLED: 'Cancelled',
  BOARDING: 'Boarding',
  DEPARTED: 'Departed',
  ARRIVED: 'Arrived',
};

// Storage Keys
export const STORAGE_KEYS = {
  SAVED_FLIGHTS: '@saved_flights',
};

// Error Messages
export const ERROR_MESSAGES = {
  NETWORK: 'Network error. Please check your connection.',
  SERVER: 'Server error. Please try again later.',
  NOT_FOUND: 'Flight not found',
  INVALID_INPUT: 'Please enter a valid flight number',
};

// App Info
export const APP_INFO = {
  NAME: 'WhereIsMyFlight',
  TAGLINE: 'Track Your Flight in Real-Time',
};
