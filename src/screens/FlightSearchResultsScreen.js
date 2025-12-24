import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  Alert,
  StatusBar,
  ScrollView,
} from 'react-native';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import { searchFlights } from '../services/api';
import Loader from '../components/Loader';

/**
 * Flight Search Results Screen - List and Map view of searched flights
 */
const FlightSearchResultsScreen = ({ route, navigation }) => {
  const { fromLocation, toLocation } = route.params;
  const [activeTab, setActiveTab] = useState('List');
  const [flights, setFlights] = useState([]);
  const [filteredFlights, setFilteredFlights] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFlights();
  }, []);

  useEffect(() => {
    filterFlightsByDate();
  }, [flights]);

  const filterFlightsByDate = () => {
    // Display all flights without any filtering
    console.log(`Showing all ${flights.length} flights for route`);
    setFilteredFlights(flights);
  };

  // Convert city names to airport codes
  const getAirportCode = (location) => {
    const airportMap = {
      'London': 'LHR',
      'Paris': 'CDG',
      'New York': 'JFK',
      'Dubai': 'DXB',
      'Tokyo': 'NRT',
      'Singapore': 'SIN',
      'Hong Kong': 'HKG',
      'Frankfurt': 'FRA',
      'Amsterdam': 'AMS',
      'Madrid': 'MAD',
      'Rome': 'FCO',
      'Munich': 'MUC',
      'Athens': 'ATH',
      'Istanbul': 'IST',
      'Zurich': 'ZRH',
      'Vienna': 'VIE',
      'Copenhagen': 'CPH',
      'Oslo': 'OSL',
      'Stockholm': 'ARN',
      'Berlin': 'BER',
      'Barcelona': 'BCN',
      'Milan': 'MXP',
      'Larnaca': 'LCA',
      'Izmir': 'ADB',
    };
    
    // Return the code if it exists, otherwise return the input (assume it's already a code)
    return airportMap[location] || location.toUpperCase();
  };

  const fetchFlights = async () => {
    setLoading(true);
    try {
      console.log('Searching flights:', fromLocation, '→', toLocation);
      
      const results = await searchFlights(fromLocation, toLocation);
      setFlights(results);
    } catch (error) {
      console.error('Fetch error:', error);
      const errorMsg = error.message || 'Failed to fetch flights. Please check your API key.';
      Alert.alert('Error', errorMsg);
      setFlights([]);
    } finally {
      setLoading(false);
    }
  };

  const getAirlineIcon = (airlineCode) => {
    const airlineIcons = {
      'LH': '🟠', 'FR': '🔵', 'LX': '🟥', 'TK': '🔴',
      'BA': '🔵', 'AF': '🔵', 'KL': '🔵', 'EK': '🟥',
      '6E': '🟠', 'AI': '🔴', 'SG': '🟡',
    };
    return airlineIcons[airlineCode] || '✈️';
  };

  const formatTime = (dateTimeString) => {
    if (!dateTimeString) return '--:--';
    try {
      const date = new Date(dateTimeString);
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    } catch {
      return '--:--';
    }
  };

  const formatDate = (dateTimeString) => {
    if (!dateTimeString) return '';
    try {
      const date = new Date(dateTimeString);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[date.getMonth()]} ${date.getDate()}`;
    } catch {
      return '';
    }
  };

  const renderFlightCard = ({ item }) => (
    <TouchableOpacity
      style={styles.flightCard}
      onPress={() => navigation.navigate('FlightStatus', { flight: item })}
    >
      <View style={styles.cardHeader}>
        <View style={styles.airlineInfo}>
          <View style={[styles.airlineIcon, { backgroundColor: item.airlineColor || colors.primary }]}>
            <Text style={styles.airlineIconText}>{getAirlineIcon(item.airlineCode)}</Text>
          </View>
          <View>
            <Text style={styles.flightNumber}>{item.flightNumber}</Text>
            <Text style={styles.airlineName}>{item.airlineName}</Text>
          </View>
        </View>
        <View style={styles.flightMeta}>
          <Text style={styles.statusBadge}>{item.status}</Text>
        </View>
      </View>

      <View style={styles.routeContainer}>
        <View style={styles.cityInfo}>
          <Text style={styles.airportCode}>{item.departure}</Text>
          <Text style={styles.flightTime}>{formatTime(item.departureTime)}</Text>
          <Text style={styles.flightDate}>{formatDate(item.departureTime)}</Text>
        </View>

        <View style={styles.routeVisualization}>
          <View style={styles.routeLine} />
          <Text style={styles.planeIcon}>✈️</Text>
        </View>

        <View style={styles.cityInfo}>
          <Text style={styles.airportCode}>{item.arrival}</Text>
          <Text style={styles.flightTime}>{formatTime(item.arrivalTime)}</Text>
          <Text style={styles.flightDate}>{formatDate(item.arrivalTime)}</Text>
        </View>
      </View>

      {item.aircraftCode && (
        <Text style={styles.aircraftInfo}>✈ {item.aircraftCode}</Text>
      )}
    </TouchableOpacity>
  );

return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        
        <View style={styles.headerCenter}>
          <Text style={styles.title}>Search Results</Text>
          <Text style={styles.subtitle}>{fromLocation} → {toLocation}</Text>
        </View>
        
        <View style={styles.placeholder} />
      </View>

      {/* Flight Count */}
      <View style={styles.resultHeader}>
        <Text style={styles.resultCount}>
          {filteredFlights.length} {filteredFlights.length === 1 ? 'Flight' : 'Flights'} Available
        </Text>
        <Text style={styles.dateInfo}>
          {fromLocation} → {toLocation}
        </Text>
      </View>

      {/* Flight List */}
      {filteredFlights.length > 0 ? (
        <FlatList
          data={filteredFlights}
          renderItem={renderFlightCard}
          keyExtractor={(item, index) => `${item.flightNumber}-${index}`}
          contentContainerStyle={styles.listContainer}
          showsVerticalScrollIndicator={false}
        />
      ) : (
        <View style={styles.emptyContainer}>
          <Text style={styles.emptyIcon}>✈️</Text>
          <Text style={styles.emptyText}>No flights found</Text>
          <Text style={styles.emptySubtext}>Try a different route</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#F5F5F7',
    alignItems: 'center',
    justifyContent: 'center',
  },
  backIcon: {
    fontSize: 24,
    color: '#000000',
  },
  headerCenter: {
    flex: 1,
    alignItems: 'center',
  },
  title: {
    fontSize: 20,
    fontWeight: '700',
    color: '#000000',
  },
  subtitle: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
  },
  placeholder: {
    width: 40,
  },
  resultHeader: {
    paddingHorizontal: 20,
    paddingVertical: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  resultCount: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
  },
  dateInfo: {
    fontSize: 14,
    fontWeight: '600',
    color: '#8E8E93',
  },
  listContainer: {
    padding: 20,
    paddingTop: 0,
  },
  flightCard: {
    backgroundColor: '#FFF9E6',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 20,
  },
  airlineInfo: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  airlineIcon: {
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
    backgroundColor: '#E8E5FF',
  },
  airlineIconText: {
    fontSize: 20,
  },
  flightNumber: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 3,
  },
  airlineName: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '500',
  },
  flightMeta: {
    alignItems: 'flex-end',
  },
  statusBadge: {
    fontSize: 11,
    color: '#2D2D2D',
    backgroundColor: '#E8E5FF',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 12,
    textTransform: 'capitalize',
    fontWeight: '700',
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  cityInfo: {
    flex: 1,
    alignItems: 'center',
  },
  airportCode: {
    fontSize: 28,
    fontWeight: '700',
    color: '#000000',
  },
  flightTime: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2D2D',
    marginTop: 6,
  },
  flightDate: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '500',
  },
  aircraftInfo: {
    fontSize: 11,
    color: '#8E8E93',
    marginTop: 16,
    fontWeight: '500',
  },
  routeVisualization: {
    flex: 1,
    alignItems: 'center',
    position: 'relative',
    paddingHorizontal: 12,
  },
  routeLine: {
    width: '100%',
    height: 2,
    backgroundColor: '#2D2D2D',
  },
  planeIcon: {
    fontSize: 20,
    position: 'absolute',
    top: -10,
  },
  emptyContainer: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 40,
  },
  emptyIcon: {
    fontSize: 60,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: '#8E8E93',
    textAlign: 'center',
  },
});

export default FlightSearchResultsScreen;
