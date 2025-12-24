import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  Dimensions,
  ActivityIndicator,
} from 'react-native';
import MapView, { Marker, Polyline, PROVIDER_GOOGLE } from 'react-native-maps';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import StatusBadge from '../components/StatusBadge';

// Airport coordinates database (major airports)
const AIRPORT_COORDINATES = {
  'JFK': { latitude: 40.6413, longitude: -73.7781, name: 'John F. Kennedy International Airport' },
  'LAX': { latitude: 33.9416, longitude: -118.4085, name: 'Los Angeles International Airport' },
  'ORD': { latitude: 41.9742, longitude: -87.9073, name: 'O\'Hare International Airport' },
  'DFW': { latitude: 32.8998, longitude: -97.0403, name: 'Dallas/Fort Worth International Airport' },
  'ATL': { latitude: 33.6407, longitude: -84.4277, name: 'Hartsfield-Jackson Atlanta International Airport' },
  'MIA': { latitude: 25.7959, longitude: -80.2870, name: 'Miami International Airport' },
  'SFO': { latitude: 37.6213, longitude: -122.3790, name: 'San Francisco International Airport' },
  'LHR': { latitude: 51.4700, longitude: -0.4543, name: 'London Heathrow Airport' },
  'CDG': { latitude: 49.0097, longitude: 2.5479, name: 'Charles de Gaulle Airport' },
  'DXB': { latitude: 25.2532, longitude: 55.3657, name: 'Dubai International Airport' },
  'HND': { latitude: 35.5494, longitude: 139.7798, name: 'Tokyo Haneda Airport' },
  'SIN': { latitude: 1.3644, longitude: 103.9915, name: 'Singapore Changi Airport' },
  // Add more airports as needed
};

const MapScreen = ({ route }) => {
  const { flight } = route.params;
  const [loading, setLoading] = useState(true);
  const [region, setRegion] = useState(null);
  const [departureCoords, setDepartureCoords] = useState(null);
  const [arrivalCoords, setArrivalCoords] = useState(null);

  useEffect(() => {
    loadMapData();
  }, []);

  const loadMapData = () => {
    try {
      // Get coordinates for departure and arrival airports
      const departure = AIRPORT_COORDINATES[flight.departure];
      const arrival = AIRPORT_COORDINATES[flight.arrival];

      if (departure && arrival) {
        setDepartureCoords(departure);
        setArrivalCoords(arrival);

        // Calculate region to show both airports
        const midLatitude = (departure.latitude + arrival.latitude) / 2;
        const midLongitude = (departure.longitude + arrival.longitude) / 2;

        const latDelta = Math.abs(departure.latitude - arrival.latitude) * 1.5;
        const lonDelta = Math.abs(departure.longitude - arrival.longitude) * 1.5;

        setRegion({
          latitude: midLatitude,
          longitude: midLongitude,
          latitudeDelta: Math.max(latDelta, 10),
          longitudeDelta: Math.max(lonDelta, 10),
        });
      } else {
        // Default to showing USA if airports not found
        setRegion({
          latitude: 39.8283,
          longitude: -98.5795,
          latitudeDelta: 50,
          longitudeDelta: 50,
        });
      }

      setLoading(false);
    } catch (error) {
      console.error('Error loading map data:', error);
      setLoading(false);
    }
  };

  if (loading || !region) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={colors.primary} />
        <Text style={styles.loadingText}>Loading map...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <MapView
        provider={PROVIDER_GOOGLE}
        style={styles.map}
        initialRegion={region}
        customMapStyle={mapDarkStyle}
      >
        {/* Departure Marker */}
        {departureCoords && (
          <Marker
            coordinate={{
              latitude: departureCoords.latitude,
              longitude: departureCoords.longitude,
            }}
            title={flight.departure}
            description={departureCoords.name}
            pinColor={colors.success}
          />
        )}

        {/* Arrival Marker */}
        {arrivalCoords && (
          <Marker
            coordinate={{
              latitude: arrivalCoords.latitude,
              longitude: arrivalCoords.longitude,
            }}
            title={flight.arrival}
            description={arrivalCoords.name}
            pinColor={colors.primary}
          />
        )}

        {/* Flight Path */}
        {departureCoords && arrivalCoords && (
          <Polyline
            coordinates={[
              {
                latitude: departureCoords.latitude,
                longitude: departureCoords.longitude,
              },
              {
                latitude: arrivalCoords.latitude,
                longitude: arrivalCoords.longitude,
              },
            ]}
            strokeColor={colors.primary}
            strokeWidth={3}
            lineDashPattern={[10, 5]}
          />
        )}
      </MapView>

      {/* Flight Info Card */}
      <View style={styles.infoCard}>
        <View style={styles.infoHeader}>
          <Text style={styles.flightNumber}>{flight.flightNumber}</Text>
          <StatusBadge status={flight.status} />
        </View>

        <View style={styles.routeInfo}>
          <View style={styles.routePoint}>
            <Text style={styles.routeLabel}>From</Text>
            <Text style={styles.routeCode}>{flight.departure}</Text>
          </View>

          <View style={styles.arrow}>
            <Text style={styles.arrowText}>→</Text>
          </View>

          <View style={styles.routePoint}>
            <Text style={styles.routeLabel}>To</Text>
            <Text style={styles.routeCode}>{flight.arrival}</Text>
          </View>
        </View>

        <View style={styles.timeInfo}>
          <View style={styles.timeItem}>
            <Text style={styles.timeLabel}>Departure</Text>
            <Text style={styles.timeValue}>{flight.scheduledDeparture}</Text>
          </View>
          <View style={styles.timeItem}>
            <Text style={styles.timeLabel}>Arrival</Text>
            <Text style={styles.timeValue}>{flight.estimatedArrival}</Text>
          </View>
        </View>
      </View>
    </View>
  );
};

// Dark mode map styling
const mapDarkStyle = [
  { elementType: 'geometry', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.stroke', stylers: [{ color: '#242f3e' }] },
  { elementType: 'labels.text.fill', stylers: [{ color: '#746855' }] },
  {
    featureType: 'administrative.locality',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'poi',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'geometry',
    stylers: [{ color: '#263c3f' }],
  },
  {
    featureType: 'poi.park',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#6b9a76' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry',
    stylers: [{ color: '#38414e' }],
  },
  {
    featureType: 'road',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#212a37' }],
  },
  {
    featureType: 'road',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#9ca5b3' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry',
    stylers: [{ color: '#746855' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'geometry.stroke',
    stylers: [{ color: '#1f2835' }],
  },
  {
    featureType: 'road.highway',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#f3d19c' }],
  },
  {
    featureType: 'transit',
    elementType: 'geometry',
    stylers: [{ color: '#2f3948' }],
  },
  {
    featureType: 'transit.station',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#d59563' }],
  },
  {
    featureType: 'water',
    elementType: 'geometry',
    stylers: [{ color: '#17263c' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.fill',
    stylers: [{ color: '#515c6d' }],
  },
  {
    featureType: 'water',
    elementType: 'labels.text.stroke',
    stylers: [{ color: '#17263c' }],
  },
];

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: colors.background,
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    marginTop: theme.spacing.md,
    fontSize: theme.fontSize.md,
    color: colors.textSecondary,
  },
  map: {
    width: Dimensions.get('window').width,
    height: Dimensions.get('window').height,
  },
  infoCard: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    backgroundColor: colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.md,
    ...theme.shadows.card,
  },
  infoHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: theme.spacing.md,
  },
  flightNumber: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: colors.text,
  },
  routeInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: theme.spacing.md,
  },
  routePoint: {
    flex: 1,
  },
  routeLabel: {
    fontSize: theme.fontSize.sm,
    color: colors.textSecondary,
  },
  routeCode: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: colors.text,
    marginTop: theme.spacing.xs,
  },
  arrow: {
    paddingHorizontal: theme.spacing.md,
  },
  arrowText: {
    fontSize: theme.fontSize.xl,
    color: colors.primary,
  },
  timeInfo: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingTop: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
  },
  timeItem: {
    flex: 1,
  },
  timeLabel: {
    fontSize: theme.fontSize.sm,
    color: colors.textSecondary,
  },
  timeValue: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.medium,
    color: colors.text,
    marginTop: theme.spacing.xs,
  },
});

export default MapScreen;
