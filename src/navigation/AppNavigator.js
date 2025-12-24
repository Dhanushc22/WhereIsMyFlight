import React from 'react';
import { StatusBar } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';

// Import screens
import SplashScreen from '../screens/SplashScreen';
import HomeScreen from '../screens/HomeScreen';
import FlightStatusScreen from '../screens/FlightStatusScreen';
import FlightSearchResultsScreen from '../screens/FlightSearchResultsScreen';
import MapScreen from '../screens/MapScreen';
import SavedFlightsScreen from '../screens/SavedFlightsScreen';

const Stack = createStackNavigator();

/**
 * Main navigation stack for the app
 */
const AppNavigator = () => {
  return (
    <>
      <StatusBar barStyle="dark-content" backgroundColor="#ffffff" />
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
        headerStyle: {
          backgroundColor: colors.card,
          elevation: 0,
          shadowOpacity: 0,
          borderBottomWidth: 1,
          borderBottomColor: colors.divider,
        },
        headerTintColor: colors.text,
        headerTitleStyle: {
          fontWeight: theme.fontWeight.bold,
          fontSize: theme.fontSize.lg,
        },
        headerBackTitleVisible: false,
        cardStyle: {
          backgroundColor: colors.background,
        },
      }}
    >
      <Stack.Screen
        name="Splash"
        component={SplashScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Home"
        component={HomeScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="FlightSearchResults"
        component={FlightSearchResultsScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="FlightStatus"
        component={FlightStatusScreen}
        options={{
          headerShown: false,
        }}
      />

      <Stack.Screen
        name="Map"
        component={MapScreen}
        options={{
          title: 'Flight Map',
        }}
      />

      <Stack.Screen
        name="SavedFlights"
        component={SavedFlightsScreen}
        options={{
          title: 'Saved Flights',
        }}
      />
      </Stack.Navigator>
    </>
  );
};

export default AppNavigator;
