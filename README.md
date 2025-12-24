# WhereIsMyFlight - React Native App

A modern flight tracking application built with React Native and Expo that integrates with your Spring Boot backend.

## Features

- 🔍 **Flight Search**: Track any flight by number
- ✈️ **Real-time Status**: View live flight status (On Time, Delayed, Cancelled)
- 🗺️ **Interactive Maps**: Visualize flight routes on Google Maps
- 💾 **Save Flights**: Bookmark your favorite flights for quick access
- 🌙 **Dark Theme**: Beautiful dark mode interface

## Tech Stack

- **React Native** with Expo
- **React Navigation** for screen navigation
- **Axios** for API communication
- **AsyncStorage** for local data persistence
- **React Native Maps** for flight visualization
- **Spring Boot Backend** REST API

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- Android device with USB debugging enabled OR Android emulator
- Spring Boot backend running on `localhost:8080`

## Installation

1. Navigate to project directory:
```bash
cd d:\Spring\SpringBoot\WhereIsMyFlightRN
```

2. Dependencies are already installed (752 packages)

## Running the App

### Option 1: Run on Physical Android Device (Recommended)

1. Enable USB debugging on your Android device
2. Connect device via USB cable
3. Start the development server:
```bash
npx expo start
```

4. Scan the QR code with **Expo Go** app from Google Play Store

### Option 2: Build and Install APK Directly

```bash
npx expo run:android
```

This will build and install the app directly on your connected device.

### Option 3: Use Android Emulator

1. Make sure Android Studio is installed with an emulator
2. Start emulator
3. Run:
```bash
npx expo start --android
```

## Backend Configuration

The app connects to your Spring Boot backend at:
- **Base URL**: `http://10.0.2.2:8080` (Android emulator)
- **For physical device**: Update `API_BASE_URL` in `src/utils/constants.js` to your computer's local IP (e.g., `http://192.168.1.100:8080`)

### API Endpoint
```
GET /api/flights/{flightNumber}
```

**Response Example:**
```json
{
  "flightNumber": "AA123",
  "airline": "American Airlines",
  "departure": "JFK",
  "arrival": "LAX",
  "status": "On Time",
  "scheduledDeparture": "10:00 AM",
  "estimatedArrival": "2:30 PM"
}
```

## Google Maps Setup

The app is pre-configured with your Google Maps API key:
```
AIzaSyC6otFA0g6_pPcqgrBs9FJJFOlFisf0jn8
```

Make sure this key has the following APIs enabled:
- Maps SDK for Android
- Maps SDK for iOS (if testing on iOS)

## Project Structure

```
WhereIsMyFlightRN/
├── src/
│   ├── components/          # Reusable components
│   │   ├── FlightCard.js
│   │   ├── Loader.js
│   │   └── StatusBadge.js
│   ├── navigation/          # Navigation configuration
│   │   └── AppNavigator.js
│   ├── screens/             # App screens
│   │   ├── SplashScreen.js
│   │   ├── HomeScreen.js
│   │   ├── FlightStatusScreen.js
│   │   ├── MapScreen.js
│   │   └── SavedFlightsScreen.js
│   ├── services/            # API services
│   │   └── api.js
│   ├── theme/               # Theme configuration
│   │   ├── colors.js
│   │   └── theme.js
│   └── utils/               # Utilities
│       └── constants.js
├── App.js                   # App entry point
├── app.json                 # Expo configuration
└── package.json             # Dependencies
```

## App Screens

1. **Splash Screen**: Animated intro with app logo
2. **Home Screen**: Search flights by flight number
3. **Flight Status Screen**: Detailed flight information with save option
4. **Map Screen**: Visual flight route on Google Maps
5. **Saved Flights Screen**: List of bookmarked flights

## Troubleshooting

### Cannot connect to backend
- For **physical device**: Change `API_BASE_URL` in `src/utils/constants.js` to your computer's IP address
- For **emulator**: Keep `http://10.0.2.2:8080` (already configured)
- Ensure Spring Boot backend is running
- Check firewall settings

### Google Maps not showing
- Verify API key is valid
- Enable Maps SDK for Android in Google Cloud Console
- Check internet connection

### App won't install
- Enable USB debugging on device
- Allow installation from unknown sources
- Check device storage space

## Building for Production

### Create APK
```bash
eas build --platform android --profile preview
```

### Create AAB (for Google Play)
```bash
eas build --platform android --profile production
```

## Future Enhancements

- Push notifications for flight status changes
- Airport information and amenities
- Weather integration
- Multi-leg flight tracking
- Offline mode support

## Support

For issues or questions:
- Check Spring Boot backend logs
- Review React Native error messages
- Enable debug mode in Expo Dev Tools

---

**Version**: 1.0.0  
**License**: MIT  
**Author**: WhereIsMyFlight Team
