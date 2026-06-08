import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { getDayName, getDayNumber, isToday } from '../utils/dateUtils';
import { Colors } from '../contexts/ThemeContext';

interface DaySelectorProps {
  days: Date[];
  selectedDate: Date;
  onSelectDate: (date: Date) => void;
}

export function DaySelector({ days, selectedDate, onSelectDate }: DaySelectorProps) {
  return (
    <View style={styles.container}>
      {days.map((day) => {
        const selected = day.toDateString() === selectedDate.toDateString();
        const today = isToday(day);

        return (
          <TouchableOpacity
            key={day.toISOString()}
            style={[
              styles.dayButton,
              selected && styles.dayButtonSelected,
              today && !selected && styles.dayButtonToday,
            ]}
            onPress={() => onSelectDate(day)}
            activeOpacity={0.7}
          >
            <Text
              style={[
                styles.dayName,
                selected && styles.dayNameSelected,
                today && !selected && styles.dayNameToday,
              ]}
            >
              {getDayName(day)}
            </Text>
            <Text
              style={[
                styles.dayNumber,
                selected && styles.dayNumberSelected,
                today && !selected && styles.dayNumberToday,
              ]}
            >
              {getDayNumber(day)}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 4,
    marginBottom: 20,
  },
  dayButton: {
    alignItems: 'center',
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: 12,
    minWidth: 44,
  },
  dayButtonSelected: {
    backgroundColor: Colors.accent,
  },
  dayButtonToday: {
    backgroundColor: `${Colors.accent}20`,
  },
  dayName: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
    marginBottom: 4,
  },
  dayNameSelected: {
    color: Colors.textLight,
  },
  dayNameToday: {
    color: Colors.accent,
  },
  dayNumber: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  dayNumberSelected: {
    color: Colors.textLight,
  },
  dayNumberToday: {
    color: Colors.accent,
  },
});
