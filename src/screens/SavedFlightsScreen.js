import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  RefreshControl,
  TouchableOpacity,
  Alert,
} from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useFocusEffect } from '@react-navigation/native';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import { STORAGE_KEYS } from '../utils/constants';
import FlightCard from '../components/FlightCard';

/**
 * Saved Flights Screen - Displays list of saved flights
 */
const SavedFlightsScreen = ({ navigation }) => {
  const [savedFlights, setSavedFlights] = useState([]);
  const [refreshing, setRefreshing] = useState(false);
  const [loading, setLoading] = useState(true);

  // Load saved flights when screen comes into focus
  useFocusEffect(
    useCallback(() => {
      loadSavedFlights();
    }, [])
  );

  const loadSavedFlights = async () => {
    try {
      const flights = await AsyncStorage.getItem(STORAGE_KEYS.SAVED_FLIGHTS);
      if (flights) {
        setSavedFlights(JSON.parse(flights));
      } else {
        setSavedFlights([]);
      }
    } catch (error) {
      console.error('Error loading saved flights:', error);
      Alert.alert('Error', 'Failed to load saved flights');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  const onRefresh = () => {
    setRefreshing(true);
    loadSavedFlights();
  };

  const handleFlightPress = (flight) => {
    navigation.navigate('FlightStatus', { flight });
  };

  const handleDeleteFlight = (flightNumber) => {
    Alert.alert(
      'Remove Flight',
      'Are you sure you want to remove this flight from saved flights?',
      [
        {
          text: 'Cancel',
          style: 'cancel',
        },
        {
          text: 'Remove',
          style: 'destructive',
          onPress: () => deleteFlight(flightNumber),
        },
      ]
    );
  };

  const deleteFlight = async (flightNumber) => {
    try {
      const updatedFlights = savedFlights.filter(
        (flight) => flight.flightNumber !== flightNumber
      );
      await AsyncStorage.setItem(
        STORAGE_KEYS.SAVED_FLIGHTS,
        JSON.stringify(updatedFlights)
      );
      setSavedFlights(updatedFlights);
      Alert.alert('Success', 'Flight removed from saved flights');
    } catch (error) {
      console.error('Error deleting flight:', error);
      Alert.alert('Error', 'Failed to remove flight');
    }
  };

  const renderFlightItem = ({ item }) => (
    <View style={styles.flightItemContainer}>
      <TouchableOpacity
        onPress={() => handleFlightPress(item)}
        activeOpacity={0.7}
      >
        <FlightCard flight={item} />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.deleteButton}
        onPress={() => handleDeleteFlight(item.flightNumber)}
        activeOpacity={0.7}
      >
        <Text style={styles.deleteButtonText}>🗑️ Remove</Text>
      </TouchableOpacity>
    </View>
  );

  const renderEmptyState = () => (
    <View style={styles.emptyContainer}>
      <Text style={styles.emptyIcon}>✈️</Text>
      <Text style={styles.emptyTitle}>No Saved Flights</Text>
      <Text style={styles.emptyText}>
        Track a flight and save it to see it here
      </Text>
      <TouchableOpacity
        style={styles.trackButton}
        onPress={() => navigation.navigate('Home')}
        activeOpacity={0.8}
      >
        <Text style={styles.trackButtonText}>Track a Flight</Text>
      </TouchableOpacity>
    </View>
  );

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Loading saved flights...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={savedFlights}
        renderItem={renderFlightItem}
        keyExtractor={(item) => item.flightNumber}
        contentContainerStyle={[
          styles.listContent,
          savedFlights.length === 0 && styles.listContentEmpty,
        ]}
        ListEmptyComponent={renderEmptyState}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
            colors={[colors.primary]}
          />
        }
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
};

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
    fontSize: theme.fontSize.md,
    color: colors.textSecondary,
  },
  listContent: {
    padding: theme.spacing.md,
  },
  listContentEmpty: {
    flex: 1,
  },
  flightItemContainer: {
    marginBottom: theme.spacing.md,
  },
  deleteButton: {
    backgroundColor: colors.error,
    borderRadius: theme.borderRadius.md,
    padding: theme.spacing.sm,
    marginTop: theme.spacing.sm,
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: theme.fontSize.sm,
    fontWeight: theme.fontWeight.medium,
    color: colors.text,
  },
  separator: {
    height: theme.spacing.md,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: theme.spacing.xl,
  },
  emptyIcon: {
    fontSize: 80,
    marginBottom: theme.spacing.lg,
  },
  emptyTitle: {
    fontSize: theme.fontSize.xl,
    fontWeight: theme.fontWeight.bold,
    color: colors.text,
    marginBottom: theme.spacing.sm,
  },
  emptyText: {
    fontSize: theme.fontSize.md,
    color: colors.textSecondary,
    textAlign: 'center',
    marginBottom: theme.spacing.xl,
  },
  trackButton: {
    backgroundColor: colors.primary,
    borderRadius: theme.borderRadius.md,
    paddingVertical: theme.spacing.md,
    paddingHorizontal: theme.spacing.xl,
  },
  trackButtonText: {
    fontSize: theme.fontSize.md,
    fontWeight: theme.fontWeight.bold,
    color: colors.text,
  },
});

export default SavedFlightsScreen;
