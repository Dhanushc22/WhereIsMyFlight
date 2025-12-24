import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors } from '../theme/colors';
import { theme } from '../theme/theme';
import { FLIGHT_STATUS } from '../utils/constants';

/**
 * Status badge component for flight status display
 */
const StatusBadge = ({ status }) => {
  const getStatusStyle = () => {
    switch (status) {
      case FLIGHT_STATUS.ON_TIME:
      case FLIGHT_STATUS.ARRIVED:
        return styles.onTime;
      case FLIGHT_STATUS.DELAYED:
      case FLIGHT_STATUS.BOARDING:
        return styles.delayed;
      case FLIGHT_STATUS.CANCELLED:
        return styles.cancelled;
      default:
        return styles.default;
    }
  };

  return (
    <View style={[styles.container, getStatusStyle()]}>
      <Text style={styles.text}>{status}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: theme.spacing.md,
    paddingVertical: theme.spacing.sm,
    borderRadius: theme.borderRadius.sm,
    alignSelf: 'flex-start',
  },
  text: {
    fontSize: theme.fontSize.xs,
    fontWeight: theme.fontWeight.medium,
    color: colors.text,
  },
  onTime: {
    backgroundColor: colors.statusOnTimeBg,
  },
  delayed: {
    backgroundColor: colors.statusDelayedBg,
  },
  cancelled: {
    backgroundColor: colors.statusCancelledBg,
  },
  default: {
    backgroundColor: colors.surface,
  },
});

export default StatusBadge;
