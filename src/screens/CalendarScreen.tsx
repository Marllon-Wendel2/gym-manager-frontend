import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Header } from '../components/Header';
import { DaySelector } from '../components/DaySelector';
import { ScheduleCard } from '../components/ScheduleCard';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { schedulesApi, reservationsApi } from '../services/api';
import { DaySchedule } from '../types';
import { Colors } from '../contexts/ThemeContext';
import {
  getWeekDays,
  nextWeek,
  prevWeek,
  formatDateBR,
  getWeekRange,
} from '../utils/dateUtils';

export default function CalendarScreen() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [weekDays, setWeekDays] = useState<Date[]>([]);
  const [calendarDays, setCalendarDays] = useState<DaySchedule[]>([]);
  const [loading, setLoading] = useState(true);
  const [reserving, setReserving] = useState<string | null>(null);

  useEffect(() => {
    setWeekDays(getWeekDays(currentDate));
  }, [currentDate]);

  const loadCalendar = useCallback(async () => {
    try {
      setLoading(true);
      const response = await schedulesApi.getCalendar();
      setCalendarDays(response.days);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Erro ao carregar calendário';
      Alert.alert('Erro', message);
    } finally {
      setLoading(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadCalendar();
    }, [loadCalendar])
  );

  const handleNextWeek = () => {
    setCurrentDate(nextWeek(currentDate));
  };

  const handlePrevWeek = () => {
    setCurrentDate(prevWeek(currentDate));
  };

  const handleReserve = async (scheduleId: string) => {
    try {
      setReserving(scheduleId);
      await reservationsApi.create(scheduleId);
      Alert.alert('Sucesso', 'Reserva criada com sucesso!');
      loadCalendar();
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Erro ao criar reserva';
      Alert.alert('Erro', message);
    } finally {
      setReserving(null);
    }
  };

  const getSelectedDaySchedule = (): DaySchedule | undefined => {
    const dateStr = selectedDate.toISOString().split('T')[0];
    return calendarDays.find((d) => d.date === dateStr);
  };

  const selectedSchedule = getSelectedDaySchedule();

  return (
    <View style={styles.container}>
      <Header title="Calendário" />

      <ScrollView style={styles.content} contentContainerStyle={styles.contentContainer}>
        <View style={styles.weekNavigation}>
          <TouchableOpacity onPress={handlePrevWeek} style={styles.navButton}>
            <Text style={styles.navButtonText}>← Semana anterior</Text>
          </TouchableOpacity>
          <Text style={styles.weekRange}>
            {formatDateBR(getWeekRange(currentDate).start)} -{' '}
            {formatDateBR(getWeekRange(currentDate).end)}
          </Text>
          <TouchableOpacity onPress={handleNextWeek} style={styles.navButton}>
            <Text style={styles.navButtonText}>Próxima semana →</Text>
          </TouchableOpacity>
        </View>

        <DaySelector
          days={weekDays}
          selectedDate={selectedDate}
          onSelectDate={setSelectedDate}
        />

        {loading ? (
          <LoadingSpinner message="Carregando horários..." />
        ) : selectedSchedule ? (
          <View>
            <Text style={styles.dayTitle}>
              Horários para {formatDateBR(selectedDate)}
            </Text>
            {selectedSchedule.hours.length > 0 ? (
              selectedSchedule.hours.map((hourSlot) => (
                <ScheduleCard
                  key={hourSlot.scheduleId}
                  hour={hourSlot}
                  onReserve={handleReserve}
                  isLoading={reserving === hourSlot.scheduleId}
                />
              ))
            ) : (
              <View style={styles.emptyState}>
                <Text style={styles.emptyText}>
                  Nenhum horário disponível para este dia
                </Text>
              </View>
            )}
          </View>
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhum horário encontrado</Text>
          </View>
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  content: {
    flex: 1,
  },
  contentContainer: {
    padding: 16,
  },
  weekNavigation: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  navButton: {
    padding: 8,
  },
  navButtonText: {
    fontSize: 13,
    color: Colors.accent,
    fontWeight: '500',
  },
  weekRange: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
    marginBottom: 12,
  },
  emptyState: {
    alignItems: 'center',
    padding: 40,
  },
  emptyText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
