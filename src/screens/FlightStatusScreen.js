import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions,
  StatusBar,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';

const { width, height } = Dimensions.get('window');

/**
 * Flight Status Screen - Displays detailed flight information with map
 */
const FlightStatusScreen = ({ route, navigation }) => {
  const { flight } = route.params;
  const [showInfo, setShowInfo] = useState(false);
  const [flightProgress, setFlightProgress] = useState(0);
  const slideAnim = useRef(new Animated.Value(0)).current;
  const progressAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    // Calculate flight progress based on current time
    calculateFlightProgress();
    
    // Animate progress bar
    Animated.timing(progressAnim, {
      toValue: flightProgress,
      duration: 1500,
      useNativeDriver: false,
    }).start();
  }, [flightProgress]);

  const calculateFlightProgress = () => {
    if (!flight.departureTime || !flight.arrivalTime) {
      setFlightProgress(0.5); // Default to 50% if times not available
      return;
    }

    const now = new Date();
    const departure = new Date(flight.departureTime);
    const arrival = new Date(flight.arrivalTime);
    
    const totalDuration = arrival - departure;
    const elapsed = now - departure;
    
    const progress = Math.max(0, Math.min(1, elapsed / totalDuration));
    setFlightProgress(progress);
  };

  const toggleInfo = () => {
    Animated.timing(slideAnim, {
      toValue: showInfo ? 0 : 1,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setShowInfo(!showInfo);
  };

  const infoHeight = slideAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  const formatTime = (dateString) => {
    if (!dateString) return '--:--';
    try {
      const date = new Date(dateString);
      const hours = date.getHours().toString().padStart(2, '0');
      const minutes = date.getMinutes().toString().padStart(2, '0');
      return `${hours}:${minutes}`;
    } catch {
      return '--:--';
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '';
    try {
      const date = new Date(dateString);
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      return `${months[date.getMonth()]} ${date.getDate()}, ${date.getFullYear()}`;
    } catch {
      return '';
    }
  };

  const calculateDistance = () => {
    // Simple distance calculation placeholder
    return '1,615 km';
  };

  const calculateDuration = () => {
    if (!flight.departureTime || !flight.arrivalTime) return '--';
    try {
      const dep = new Date(flight.departureTime);
      const arr = new Date(flight.arrivalTime);
      const diff = arr - dep;
      const hours = Math.floor(diff / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      return `${hours}h ${minutes}m`;
    } catch {
      return '--';
    }
  };

  const getStatusColor = (status) => {
    const statusLower = status?.toLowerCase() || '';
    if (statusLower.includes('schedule') || statusLower.includes('active')) return '#2D2D2D';
    if (statusLower.includes('delay')) return '#FF9800';
    if (statusLower.includes('cancel')) return '#F44336';
    if (statusLower.includes('land')) return '#4CAF50';
    return '#2D2D2D';
  };

  const getStatusBackground = (status) => {
    const statusLower = status?.toLowerCase() || '';
    if (statusLower.includes('schedule') || statusLower.includes('active')) return '#E8E5FF';
    if (statusLower.includes('delay')) return '#FFF3E0';
    if (statusLower.includes('cancel')) return '#FFEBEE';
    if (statusLower.includes('land')) return '#E8F5E9';
    return '#E8E5FF';
  };

  return (
    <View style={styles.container}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFFFFF" />
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Top Header Bar */}
        <View style={styles.topHeader}>
          <TouchableOpacity
            style={styles.topBackButton}
            onPress={() => navigation.goBack()}
          >
            <Text style={styles.topBackIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.topHeaderTitle}>Flight Details</Text>
          <View style={{ width: 40 }} />
        </View>

        {/* Flight Info Header */}
        <View style={styles.header}>
          <View style={styles.headerInfo}>
            <Text style={styles.flightNumber}>{flight.flightNumber}</Text>
            <Text style={styles.airline}>{flight.airlineName}</Text>
          </View>

          <View 
            style={[
              styles.statusBadge, 
              { backgroundColor: getStatusBackground(flight.status) }
            ]}
          >
            <Text style={[styles.statusText, { color: getStatusColor(flight.status) }]}>
              {flight.status}
            </Text>
          </View>
        </View>

        {/* Flight Progress Tracker */}
        <View style={styles.progressSection}>
          <Text style={styles.sectionTitle}>Live Flight Tracking</Text>
          
          <View style={styles.routeProgress}>
            <View style={styles.progressAirport}>
              <View style={styles.airportDot} />
              <Text style={styles.progressAirportCode}>{flight.departure}</Text>
              <Text style={styles.progressTime}>{formatTime(flight.departureTime)}</Text>
            </View>

            <View style={styles.progressLineContainer}>
              <View style={styles.progressLineBackground} />
              <Animated.View 
                style={[
                  styles.progressLineFilled,
                  {
                    width: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '100%'],
                    }),
                  },
                ]}
              />
              <Animated.View
                style={[
                  styles.progressPlane,
                  {
                    left: progressAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['0%', '95%'],
                    }),
                  },
                ]}
              >
                <Text style={styles.progressPlaneIcon}>✈️</Text>
              </Animated.View>
            </View>

            <View style={[styles.progressAirport, styles.progressAirportRight]}>
              <View style={[styles.airportDot, styles.airportDotArrival]} />
              <Text style={styles.progressAirportCode}>{flight.arrival}</Text>
              <Text style={styles.progressTime}>{formatTime(flight.arrivalTime)}</Text>
            </View>
          </View>

          <View style={styles.progressInfo}>
            <Text style={styles.progressLabel}>
              {Math.round(flightProgress * 100)}% Complete • {calculateDuration()} Total
            </Text>
          </View>
        </View>

        {/* Airport Details Cards */}
        <View style={styles.airportCardsContainer}>
          {/* Departure Card */}
          <View style={styles.airportCard}>
            <Text style={styles.cardLabel}>DEPARTURE</Text>
            <Text style={styles.airportCodeLarge}>{flight.departure}</Text>
            <Text style={styles.cityName}>{flight.departureCity}</Text>
            <View style={styles.cardDivider} />
            <View style={styles.timeRow}>
              <View style={styles.timeItem}>
                <Text style={styles.timeLabel}>Scheduled</Text>
                <Text style={styles.timeValue}>{formatTime(flight.departureTime)}</Text>
              </View>
              <View style={styles.timeItem}>
                <Text style={styles.timeLabel}>Terminal</Text>
                <Text style={styles.timeValue}>{flight.departureTerminal || 'N/A'}</Text>
              </View>
            </View>
            {flight.gate && (
              <View style={styles.gateRow}>
                <Text style={styles.gateLabel}>Gate:</Text>
                <Text style={styles.gateValue}>{flight.gate}</Text>
              </View>
            )}
          </View>

          {/* Arrival Card */}
          <View style={styles.airportCard}>
            <Text style={styles.cardLabel}>ARRIVAL</Text>
            <Text style={styles.airportCodeLarge}>{flight.arrival}</Text>
            <Text style={styles.cityName}>{flight.arrivalCity}</Text>
            <View style={styles.cardDivider} />
            <View style={styles.timeRow}>
              <View style={styles.timeItem}>
                <Text style={styles.timeLabel}>Scheduled</Text>
                <Text style={styles.timeValue}>{formatTime(flight.arrivalTime)}</Text>
              </View>
              <View style={styles.timeItem}>
                <Text style={styles.timeLabel}>Terminal</Text>
                <Text style={styles.timeValue}>{flight.arrivalTerminal || 'N/A'}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Flight Information Section */}
        <View style={styles.infoSection}>
          <TouchableOpacity style={styles.infoToggle} onPress={toggleInfo}>
            <Text style={styles.infoToggleText}>Flight Details</Text>
            <Text style={styles.toggleIcon}>{showInfo ? '▲' : '▼'}</Text>
          </TouchableOpacity>

          <Animated.View style={[styles.expandableInfo, { height: infoHeight, overflow: 'hidden' }]}>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Aircraft</Text>
              <Text style={styles.detailValue}>{flight.aircraftCode || 'N/A'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Airline</Text>
              <Text style={styles.detailValue}>{flight.airlineName}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Flight ID</Text>
              <Text style={styles.detailValue}>{flight.flightId || 'N/A'}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Distance</Text>
              <Text style={styles.detailValue}>{calculateDistance()}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Duration</Text>
              <Text style={styles.detailValue}>{calculateDuration()}</Text>
            </View>
            <View style={styles.detailRow}>
              <Text style={styles.detailLabel}>Date</Text>
              <Text style={styles.detailValue}>{formatDate(flight.departureTime)}</Text>
            </View>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFFFFF',
  },
  topHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: '#FFFFFF',
  },
  topBackButton: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  topBackIcon: {
    fontSize: 28,
    color: '#2D2D2D',
    fontWeight: '600',
  },
  topHeaderTitle: {
    fontSize: 20,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingBottom: 20,
    backgroundColor: '#FFFFFF',
  },
  headerInfo: {
    flex: 1,
    marginLeft: 16,
  },
  flightNumber: {
    fontSize: 22,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  airline: {
    fontSize: 14,
    color: '#8E8E93',
    marginTop: 4,
    fontWeight: '500',
  },
  statusBadge: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 16,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '700',
    textTransform: 'capitalize',
  },
  progressSection: {
    backgroundColor: '#FFF9E6',
    margin: 20,
    padding: 24,
    borderRadius: 20,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 24,
  },
  routeProgress: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 16,
  },
  progressAirport: {
    alignItems: 'center',
    width: 60,
  },
  progressAirportRight: {
    alignItems: 'center',
  },
  airportDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2D2D2D',
    marginBottom: 8,
  },
  airportDotArrival: {
    backgroundColor: '#4CAF50',
  },
  progressAirportCode: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  progressTime: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '500',
  },
  progressLineContainer: {
    flex: 1,
    height: 4,
    position: 'relative',
    marginHorizontal: 16,
  },
  progressLineBackground: {
    position: 'absolute',
    width: '100%',
    height: 4,
    backgroundColor: '#E8E5FF',
    borderRadius: 2,
  },
  progressLineFilled: {
    position: 'absolute',
    height: 4,
    backgroundColor: '#2D2D2D',
    borderRadius: 2,
  },
  progressPlane: {
    position: 'absolute',
    top: -16,
    transform: [{ translateX: -12 }],
  },
  progressPlaneIcon: {
    fontSize: 24,
  },
  progressInfo: {
    marginTop: 8,
    alignItems: 'center',
  },
  progressLabel: {
    fontSize: 13,
    color: '#8E8E93',
    fontWeight: '600',
  },
  airportCardsContainer: {
    paddingHorizontal: 20,
    gap: 16,
  },
  airportCard: {
    backgroundColor: '#F5F5F7',
    borderRadius: 20,
    padding: 20,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  cardLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: '#8E8E93',
    letterSpacing: 1,
    marginBottom: 12,
  },
  airportCodeLarge: {
    fontSize: 36,
    fontWeight: '700',
    color: '#000000',
    marginBottom: 4,
  },
  cityName: {
    fontSize: 16,
    color: '#8E8E93',
    fontWeight: '500',
    marginBottom: 16,
  },
  cardDivider: {
    height: 1,
    backgroundColor: '#E0E0E0',
    marginBottom: 16,
  },
  timeRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  timeItem: {
    flex: 1,
  },
  timeLabel: {
    fontSize: 11,
    color: '#8E8E93',
    fontWeight: '600',
    marginBottom: 6,
  },
  timeValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#000000',
  },
  gateRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: '#E0E0E0',
  },
  gateLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
    marginRight: 8,
  },
  gateValue: {
    fontSize: 16,
    fontWeight: '700',
    color: '#2D2D2D',
  },
  infoSection: {
    margin: 20,
    backgroundColor: '#E8E5FF',
    borderRadius: 20,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  infoToggle: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 20,
  },
  infoToggleText: {
    fontSize: 16,
    fontWeight: '700',
    color: '#000000',
  },
  toggleIcon: {
    fontSize: 12,
    color: '#8E8E93',
    fontWeight: '700',
  },
  expandableInfo: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#D8D5F0',
  },
  detailLabel: {
    fontSize: 14,
    color: '#8E8E93',
    fontWeight: '600',
  },
  detailValue: {
    fontSize: 14,
    fontWeight: '700',
    color: '#2D2D2D',
    textAlign: 'right',
    flex: 1,
    marginLeft: 16,
  },
});

export default FlightStatusScreen;
