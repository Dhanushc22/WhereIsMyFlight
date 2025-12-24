import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  Animated,
  Dimensions,
  StatusBar,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import { ERROR_MESSAGES } from '../utils/constants';
import { getFlightByNumber } from '../services/api';
import { searchAirports } from '../utils/airports';
import Loader from '../components/Loader';

const { width } = Dimensions.get('window');

/**
 * Home Screen - Modern Flight Booking Interface
 */
const HomeScreen = ({ navigation }) => {
  const [tripType, setTripType] = useState('one-way');
  const [fromLocation, setFromLocation] = useState('');
  const [toLocation, setToLocation] = useState('');
  const [trackingFlight, setTrackingFlight] = useState(false);
  const [flightNumber, setFlightNumber] = useState('');
  const [fromSuggestions, setFromSuggestions] = useState([]);
  const [toSuggestions, setToSuggestions] = useState([]);
  const [showFromSuggestions, setShowFromSuggestions] = useState(false);
  const [showToSuggestions, setShowToSuggestions] = useState(false);
  
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(50)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        tension: 20,
        friction: 7,
        useNativeDriver: true,
      }),
    ]).start();
  }, []);



  const getUpcomingFlights = () => {
    const now = new Date();
    const currentHour = now.getHours();
    
    // Generate flight times based on current time
    const generateFlightTime = (hoursFromNow) => {
      const flightTime = new Date(now.getTime() + hoursFromNow * 60 * 60 * 1000);
      const hours = flightTime.getHours();
      const minutes = flightTime.getMinutes();
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${ampm}`;
    };

    const getTimeCategory = () => {
      if (currentHour >= 5 && currentHour < 12) return 'Morning';
      if (currentHour >= 12 && currentHour < 17) return 'Afternoon';
      if (currentHour >= 17 && currentHour < 21) return 'Evening';
      return 'Night';
    };

    // Define flight routes based on time of day
    const flightsByTime = {
      Morning: [
        { flightNumber: 'AI203', from: 'BLR', to: 'DXB', hours: 1.5, status: 'On Time' },
        { flightNumber: 'UK829', from: 'DEL', to: 'BOM', hours: 2.5, status: 'Boarding' },
        { flightNumber: 'SG407', from: 'BLR', to: 'SIN', hours: 3, status: 'Scheduled' },
      ],
      Afternoon: [
        { flightNumber: '6E1234', from: 'BOM', to: 'DXB', hours: 1, status: 'Boarding' },
        { flightNumber: 'EK512', from: 'DEL', to: 'DXB', hours: 2, status: 'On Time' },
        { flightNumber: 'AI147', from: 'BLR', to: 'LHR', hours: 3.5, status: 'Scheduled' },
      ],
      Evening: [
        { flightNumber: 'BA119', from: 'BOM', to: 'LHR', hours: 1.5, status: 'On Time' },
        { flightNumber: 'SG503', from: 'DEL', to: 'SIN', hours: 2, status: 'Boarding' },
        { flightNumber: 'EK569', from: 'BLR', to: 'DXB', hours: 2.5, status: 'Scheduled' },
      ],
      Night: [
        { flightNumber: 'AI191', from: 'DEL', to: 'JFK', hours: 2, status: 'Boarding' },
        { flightNumber: 'UK890', from: 'BOM', to: 'LHR', hours: 3, status: 'Scheduled' },
        { flightNumber: 'EK234', from: 'BLR', to: 'DXB', hours: 4, status: 'Scheduled' },
      ],
    };

    const timeCategory = getTimeCategory();
    const flights = flightsByTime[timeCategory];

    return flights.map(flight => ({
      ...flight,
      time: generateFlightTime(flight.hours),
      date: flight.hours < 12 ? 'Today' : 'Today',
    }));
  };

  const upcomingFlights = getUpcomingFlights();

  const handleExplore = () => {
    if (!fromLocation || !toLocation) {
      Alert.alert('Missing Information', 'Please enter origin and destination airport codes (e.g., BLR, DXB)');
      return;
    }
    
    navigation.navigate('FlightSearchResults', {
      fromLocation: fromLocation.toUpperCase(),
      toLocation: toLocation.toUpperCase(),
    });
  };

  const viewFlightDetails = (flight) => {
    setFlightNumber(flight.flightNumber);
    handleTrackFlight();
  };

  const handleSwapLocations = () => {
    const temp = fromLocation;
    setFromLocation(toLocation);
    setToLocation(temp);
    
    Animated.sequence([
      Animated.timing(slideAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(slideAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
    ]).start();
  };

  const handleTrackFlight = async () => {
    if (!flightNumber || flightNumber.trim().length < 3) {
      Alert.alert('Invalid Input', ERROR_MESSAGES.INVALID_INPUT);
      return;
    }

    setTrackingFlight(true);
    try {
      const flightData = await getFlightByNumber(flightNumber.toUpperCase());
      setTrackingFlight(false);
      navigation.navigate('FlightStatus', { flight: flightData });
      setFlightNumber('');
    } catch (error) {
      setTrackingFlight(false);
      let errorMessage = ERROR_MESSAGES.SERVER;
      if (error.response?.status === 404) {
        errorMessage = ERROR_MESSAGES.NOT_FOUND;
      } else if (error.request) {
        errorMessage = ERROR_MESSAGES.NETWORK;
      }
      Alert.alert('Error', errorMessage);
    }
  };

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header without Gradient */}
      <Animated.View style={{ opacity: fadeAnim }}>
        <View style={styles.gradientHeader}>
          <View style={styles.headerContent}>
            <Text style={styles.headerTitle}>Where is My Flight</Text>
            <Text style={styles.headerSubtitle}>Track and book flights worldwide</Text>
          </View>
        </View>
      </Animated.View>

      <Animated.View 
        style={[
          styles.mainContent,
          { opacity: fadeAnim, transform: [{ translateY: slideAnim }] }
        ]}
      >
        {/* Trip Type Selector */}
        <View style={styles.tripTypeContainer}>
          <TouchableOpacity
            style={[styles.tripTypeButton, tripType === 'one-way' && styles.tripTypeActive]}
            onPress={() => setTripType('one-way')}
          >
            <Text style={[styles.tripTypeText, tripType === 'one-way' && styles.tripTypeTextActive]}>
              One Way
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tripTypeButton, tripType === 'round-trip' && styles.tripTypeActive]}
            onPress={() => setTripType('round-trip')}
          >
            <Text style={[styles.tripTypeText, tripType === 'round-trip' && styles.tripTypeTextActive]}>
              Round Trip
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.tripTypeButton, tripType === 'multi-city' && styles.tripTypeActive]}
            onPress={() => setTripType('multi-city')}
          >
            <Text style={[styles.tripTypeText, tripType === 'multi-city' && styles.tripTypeTextActive]}>
              Multi City
            </Text>
          </TouchableOpacity>
        </View>

        {/* Main Search Card */}
        <View style={styles.searchCard}>
          {/* From Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>FROM</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🛫</Text>
              <TextInput
                style={styles.input}
                value={fromLocation}
                onChangeText={(text) => {
                  setFromLocation(text.toUpperCase());
                  if (text.length > 0) {
                    const results = searchAirports(text, 5);
                    setFromSuggestions(results);
                    setShowFromSuggestions(true);
                  } else {
                    setShowFromSuggestions(false);
                  }
                }}
                onFocus={() => {
                  if (fromLocation.length > 0) {
                    const results = searchAirports(fromLocation, 5);
                    setFromSuggestions(results);
                    setShowFromSuggestions(true);
                  }
                }}
                placeholder="BLR"
                placeholderTextColor="#999"
                maxLength={50}
                autoCapitalize="characters"
              />
            </View>
            <Text style={styles.inputHint}>Airport code or city name</Text>
            {showFromSuggestions && fromSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                {fromSuggestions.map((airport, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionItem}
                    onPress={() => {
                      setFromLocation(airport.code);
                      setShowFromSuggestions(false);
                    }}
                  >
                    <Text style={styles.suggestionCode}>{airport.code}</Text>
                    <View style={styles.suggestionDetails}>
                      <Text style={styles.suggestionName}>{airport.name}</Text>
                      <Text style={styles.suggestionCountry}>{airport.country}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Swap Button */}
          <TouchableOpacity style={styles.swapButton} onPress={handleSwapLocations}>
            <LinearGradient
              colors={['#667eea', '#764ba2']}
              style={styles.swapGradient}
            >
              <Text style={styles.swapIcon}>⇅</Text>
            </LinearGradient>
          </TouchableOpacity>

          {/* To Location */}
          <View style={styles.inputGroup}>
            <Text style={styles.inputLabel}>TO</Text>
            <View style={styles.inputContainer}>
              <Text style={styles.inputIcon}>🛬</Text>
              <TextInput
                style={styles.input}
                value={toLocation}
                onChangeText={(text) => {
                  setToLocation(text.toUpperCase());
                  if (text.length > 0) {
                    const results = searchAirports(text, 5);
                    setToSuggestions(results);
                    setShowToSuggestions(true);
                  } else {
                    setShowToSuggestions(false);
                  }
                }}
                onFocus={() => {
                  if (toLocation.length > 0) {
                    const results = searchAirports(toLocation, 5);
                    setToSuggestions(results);
                    setShowToSuggestions(true);
                  }
                }}
                placeholder="DXB"
                placeholderTextColor="#999"
                maxLength={50}
                autoCapitalize="characters"
              />
            </View>
            <Text style={styles.inputHint}>Airport code or city name</Text>
            {showToSuggestions && toSuggestions.length > 0 && (
              <View style={styles.suggestionsContainer}>
                {toSuggestions.map((airport, index) => (
                  <TouchableOpacity
                    key={index}
                    style={styles.suggestionItem}
                    onPress={() => {
                      setToLocation(airport.code);
                      setShowToSuggestions(false);
                    }}
                  >
                    <Text style={styles.suggestionCode}>{airport.code}</Text>
                    <View style={styles.suggestionDetails}>
                      <Text style={styles.suggestionName}>{airport.name}</Text>
                      <Text style={styles.suggestionCountry}>{airport.country}</Text>
                    </View>
                  </TouchableOpacity>
                ))}
              </View>
            )}
          </View>

          {/* Search Button */}
          <TouchableOpacity onPress={handleExplore}>
            <View style={styles.searchButton}>
              <Text style={styles.searchButtonText}>🔍 Search Flights</Text>
            </View>
          </TouchableOpacity>
        </View>

        {/* Upcoming Flights */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Upcoming Flights</Text>
          <View style={styles.upcomingFlightsContainer}>
            {upcomingFlights.map((flight, index) => (
              <TouchableOpacity
                key={index}
                style={styles.upcomingFlightCard}
                onPress={() => viewFlightDetails(flight)}
              >
                <View style={styles.flightIconContainer}>
                  <Text style={styles.flightIcon}>✈️</Text>
                </View>
                <View style={styles.flightDetails}>
                  <Text style={styles.flightNumber}>{flight.flightNumber}</Text>
                  <Text style={styles.flightRoute}>{flight.from} → {flight.to}</Text>
                </View>
                <View style={styles.flightTimeContainer}>
                  <Text style={styles.flightTime}>{flight.time}</Text>
                  <Text style={styles.flightStatus}>{flight.status}</Text>
                </View>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Quick Track */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>🎯 Quick Track Flight</Text>
          <View style={styles.trackCard}>
            <TextInput
              style={styles.trackInput}
              value={flightNumber}
              onChangeText={setFlightNumber}
              placeholder="Enter flight number (e.g., AI203)"
              placeholderTextColor="#999"
              autoCapitalize="characters"
            />
            <TouchableOpacity style={styles.trackButton} onPress={handleTrackFlight}>
              <View style={styles.trackButtonGradient}>
                <Text style={styles.trackButtonText}>Track</Text>
              </View>
            </TouchableOpacity>
          </View>
        </View>
      </Animated.View>
    </ScrollView>
  );
};


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  gradientHeader: {
    paddingTop: 50,
    paddingBottom: 30,
    paddingHorizontal: 20,
    backgroundColor: '#FFFFFF',
  },
  headerContent: {
    alignItems: 'flex-start',
  },
  headerTitle: {
    fontSize: 32,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  headerSubtitle: {
    fontSize: 15,
    color: '#8E8E93',
    fontWeight: '400',
  },
  mainContent: {
    padding: 20,
    marginTop: 0,
  },
  tripTypeContainer: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 24,
  },
  tripTypeButton: {
    flex: 1,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    backgroundColor: '#E8E5FF',
    minHeight: 120,
  },
  tripTypeActive: {
    backgroundColor: '#2D2D2D',
  },
  tripTypeText: {
    fontSize: 15,
    color: '#2D2D2D',
    fontWeight: '600',
  },
  tripTypeTextActive: {
    color: '#FFFFFF',
  },
  searchCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 24,
    padding: 24,
    marginBottom: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  inputLabel: {
    fontSize: 11,
    color: '#999',
    fontWeight: '600',
    marginBottom: 8,
    letterSpacing: 1,
  },
  inputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    paddingHorizontal: 16,
    paddingVertical: 14,
    borderWidth: 0,
  },
  inputIcon: {
    fontSize: 22,
    marginRight: 12,
  },
  input: {
    flex: 1,
    fontSize: 18,
    fontWeight: '600',
    color: '#000000',
  },
  inputHint: {
    fontSize: 10,
    color: '#999',
    marginTop: 6,
    marginLeft: 4,
  },
  swapButton: {
    alignSelf: 'center',
    marginVertical: -22,
    zIndex: 10,
  },
  swapGradient: {
    width: 44,
    height: 8,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#2D2D2D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
  },
  swapIcon: {
    fontSize: 24,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  searchButton: {
    borderRadius: 16,
    paddingVertical: 18,
    alignItems: 'center',
    backgroundColor: '#2D2D2D',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 3,
  },
  searchButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '700',
  },
  section: {
    marginBottom: 28,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 16,
  },
  routesScroll: {
    marginHorizontal: -16,
    paddingHorizontal: 16,
  },
  upcomingFlightsContainer: {
    gap: 12,
  },
  upcomingFlightCard: {
    backgroundColor: '#F5F5F7',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
    marginBottom: 12,
  },
  flightIconContainer: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: '#E8E5FF',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 14,
  },
  flightIcon: {
    fontSize: 24,
  },
  flightDetails: {
    flex: 1,
  },
  flightNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  flightRoute: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '500',
  },
  flightTimeContainer: {
    alignItems: 'flex-end',
  },
  flightTime: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D2D2D',
    marginBottom: 4,
  },
  flightStatus: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
  },
  routeCard: {
    backgroundColor: '#F5F5F7',
    borderRadius: 16,
    padding: 18,
    marginRight: 12,
    width: 140,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  routeFlag: {
    fontSize: 32,
    marginBottom: 8,
  },
  routeCity: {
    fontSize: 15,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  routePath: {
    fontSize: 11,
    color: '#8E8E93',
    marginBottom: 8,
  },
  routePrice: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  trackCard: {
    backgroundColor: '#F5F5F7',
    borderRadius: 16,
    padding: 4,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  trackInput: {
    flex: 1,
    paddingHorizontal: 16,
    paddingVertical: 12,
    fontSize: 14,
    color: '#000000',
  },
  trackButton: {
    borderRadius: 14,
    overflow: 'hidden',
  },
  trackButtonGradient: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#2D2D2D',
  },
  trackButtonText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  savedButton: {
    backgroundColor: '#E8E5FF',
    borderRadius: 20,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 20,
    borderWidth: 0,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  savedIcon: {
    fontSize: 20,
    marginRight: 10,
  },
  savedText: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  suggestionsContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    marginTop: 8,
    maxHeight: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F5F5F7',
  },
  suggestionCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2D2D',
    width: 50,
  },
  suggestionDetails: {
    flex: 1,
  },
  suggestionName: {
    fontSize: 14,
    color: '#000000',
    fontWeight: '600',
  },
  suggestionCountry: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 2,
  },
});

export default HomeScreen;
