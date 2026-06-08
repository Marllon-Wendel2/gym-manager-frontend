import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { HourSlot } from '../types';
import { formatHour } from '../utils/dateUtils';
import { Colors } from '../contexts/ThemeContext';

interface ScheduleCardProps {
  hour: HourSlot;
  onReserve?: (scheduleId: string) => void;
  isLoading?: boolean;
}

export function ScheduleCard({ hour, onReserve, isLoading }: ScheduleCardProps) {
  const getStatusStyle = () => {
    if (hour.isBooked) return styles.statusReserved;
    if (hour.isBlocked) return styles.statusBlocked;
    if (!hour.isAvailable) return styles.statusBlocked;
    return styles.statusAvailable;
  };

  const getStatusLabel = () => {
    if (hour.isBooked) return 'Reservado';
    if (hour.isBlocked) return 'Bloqueado';
    if (!hour.isAvailable) return 'Ocupado';
    return 'Disponível';
  };

  const getButtonLabel = () => {
    if (hour.isBooked) return 'Reservado';
    if (hour.isBlocked) return 'Bloqueado';
    if (!hour.isAvailable) return 'Ocupado';
    return 'Reservar';
  };

  const isReservable = hour.isAvailable && !hour.isBlocked && !hour.isBooked;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.time}>{formatHour(hour.hour)}</Text>
        <View style={[styles.statusBadge, getStatusStyle()]}>
          <Text style={styles.statusText}>{getStatusLabel()}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.button,
          (!isReservable || isLoading) && styles.buttonDisabled,
        ]}
        disabled={!isReservable || !!isLoading}
        onPress={() => onReserve?.(hour.scheduleId)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            (!isReservable || isLoading) && styles.buttonTextDisabled,
          ]}
        >
          {isLoading ? 'Reservando...' : getButtonLabel()}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.surface,
    borderRadius: 10,
    padding: 16,
    marginBottom: 10,
    elevation: 1,
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  info: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  time: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  statusBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    marginLeft: 12,
  },
  statusAvailable: {
    backgroundColor: '#dcfce7',
  },
  statusReserved: {
    backgroundColor: '#dbeafe',
  },
  statusBlocked: {
    backgroundColor: Colors.background,
  },
  statusText: {
    fontSize: 11,
    fontWeight: '600',
    color: Colors.text,
  },
  button: {
    backgroundColor: Colors.accent,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  buttonDisabled: {
    backgroundColor: Colors.border,
  },
  buttonText: {
    color: Colors.textLight,
    fontSize: 14,
    fontWeight: '600',
  },
  buttonTextDisabled: {
    color: Colors.textSecondary,
  },
});
