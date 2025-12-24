import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import StatusBadge from './StatusBadge';

/**
 * Reusable flight card component
 */
const FlightCard = ({ flight, onPress }) => {
  return (
    <TouchableOpacity 
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.header}>
        <Text style={styles.airline}>{flight.airline}</Text>
        <Text style={styles.flightNumber}>{flight.flightNumber}</Text>
      </View>

      <StatusBadge status={flight.status} />

      <View style={styles.routeContainer}>
        <View style={styles.routeItem}>
          <Text style={styles.routeLabel}>From</Text>
          <Text style={styles.routeCode}>{flight.departure}</Text>
        </View>

        <View style={styles.arrow}>
          <Text style={styles.arrowText}>→</Text>
        </View>

        <View style={styles.routeItem}>
          <Text style={styles.routeLabel}>To</Text>
          <Text style={styles.routeCode}>{flight.arrival}</Text>
        </View>
      </View>

      <View style={styles.timeContainer}>
        <View style={styles.timeItem}>
          <Text style={styles.timeLabel}>Scheduled</Text>
          <Text style={styles.timeValue}>{flight.scheduledDeparture}</Text>
        </View>
        <View style={styles.timeItem}>
          <Text style={styles.timeLabel}>Estimated</Text>
          <Text style={styles.timeValue}>{flight.estimatedArrival}</Text>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: theme.borderRadius.lg,
    padding: theme.spacing.lg,
    marginBottom: theme.spacing.md,
    ...theme.shadows.card,
  },
  header: {
    marginBottom: theme.spacing.md,
  },
  airline: {
    fontSize: theme.fontSize.lg,
    fontWeight: theme.fontWeight.bold,
    color: colors.text,
  },
  flightNumber: {
    fontSize: theme.fontSize.md,
    color: colors.textSecondary,
    marginTop: theme.spacing.xs,
  },
  routeContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: theme.spacing.md,
  },
  routeItem: {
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
  timeContainer: {
    flexDirection: 'row',
    marginTop: theme.spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.divider,
    paddingTop: theme.spacing.md,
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

export default FlightCard;
