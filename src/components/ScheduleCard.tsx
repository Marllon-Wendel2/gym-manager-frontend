import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { ScheduleTimeSlot } from '../types';
import { Colors } from '../contexts/ThemeContext';

interface ScheduleCardProps {
  slot: ScheduleTimeSlot;
  onReserve?: (slotId: string) => void;
}

export function ScheduleCard({ slot, onReserve }: ScheduleCardProps) {
  const getStatusStyle = () => {
    if (slot.hasReservation) return styles.statusReserved;
    if (!slot.available || slot.isBlocked) return styles.statusBlocked;
    return styles.statusAvailable;
  };

  const getStatusLabel = () => {
    if (slot.hasReservation) return 'Minha Reserva';
    if (slot.isBlocked) return 'Bloqueado';
    if (!slot.available) return 'Ocupado';
    return 'Disponível';
  };

  const getButtonLabel = () => {
    if (slot.hasReservation) return 'Reservado';
    if (slot.isBlocked) return 'Bloqueado';
    if (!slot.available) return 'Ocupado';
    return 'Reservar';
  };

  const isReservable = slot.available && !slot.isBlocked && !slot.hasReservation;

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text style={styles.time}>{slot.time}</Text>
        <View style={[styles.statusBadge, getStatusStyle()]}>
          <Text style={styles.statusText}>{getStatusLabel()}</Text>
        </View>
      </View>
      <TouchableOpacity
        style={[
          styles.button,
          !isReservable && styles.buttonDisabled,
        ]}
        disabled={!isReservable}
        onPress={() => onReserve?.(slot.id)}
        activeOpacity={0.7}
      >
        <Text
          style={[
            styles.buttonText,
            !isReservable && styles.buttonTextDisabled,
          ]}
        >
          {getButtonLabel()}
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  info: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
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
