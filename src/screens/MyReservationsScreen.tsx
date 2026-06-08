import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
  RefreshControl,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Header } from '../components/Header';
import { LoadingSpinner } from '../components/LoadingSpinner';
import { reservationsApi } from '../services/api';
import { Reservation } from '../types';
import { formatDateBR, formatHour } from '../utils/dateUtils';
import { Colors } from '../contexts/ThemeContext';

export default function MyReservationsScreen() {
  const [reservations, setReservations] = useState<Reservation[]>([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [cancellingId, setCancellingId] = useState<string | null>(null);

  const loadReservations = useCallback(async () => {
    try {
      const data = await reservationsApi.getMyReservations();
      setReservations(data);
    } catch (error: unknown) {
      const message =
        error instanceof Error ? error.message : 'Erro ao carregar reservas';
      Alert.alert('Erro', message);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, []);

  useFocusEffect(
    useCallback(() => {
      loadReservations();
    }, [loadReservations])
  );

  const handleRefresh = () => {
    setRefreshing(true);
    loadReservations();
  };

  const handleCancel = (reservation: Reservation) => {
    Alert.alert(
      'Cancelar Reserva',
      'Tem certeza que deseja cancelar esta reserva?',
      [
        { text: 'Não', style: 'cancel' },
        {
          text: 'Sim, cancelar',
          style: 'destructive',
          onPress: async () => {
            try {
              setCancellingId(reservation.id);
              await reservationsApi.cancel(reservation.id);
              Alert.alert('Sucesso', 'Reserva cancelada com sucesso!');
              loadReservations();
            } catch (error: unknown) {
              const message =
                error instanceof Error ? error.message : 'Erro ao cancelar reserva';
              Alert.alert('Erro', message);
            } finally {
              setCancellingId(null);
            }
          },
        },
      ]
    );
  };

  const getStatusColor = (status: Reservation['status']) => {
    switch (status) {
      case 'ATIVA':
        return Colors.success;
      case 'CANCELADA':
        return Colors.error;
      case 'CONCLUIDA':
        return Colors.textSecondary;
      default:
        return Colors.textSecondary;
    }
  };

  const getStatusLabel = (status: Reservation['status']) => {
    switch (status) {
      case 'ATIVA':
        return 'Ativa';
      case 'CANCELADA':
        return 'Cancelada';
      case 'CONCLUIDA':
        return 'Concluída';
      default:
        return status;
    }
  };

  const renderReservation = ({ item }: { item: Reservation }) => (
    <View style={styles.card}>
      <View style={styles.cardHeader}>
        <Text style={styles.cardDate}>
          {item.schedule ? formatDateBR(item.schedule.date) : '-'}
        </Text>
        <View
          style={[
            styles.statusBadge,
            { backgroundColor: getStatusColor(item.status) + '20' },
          ]}
        >
          <Text
            style={[styles.statusText, { color: getStatusColor(item.status) }]}
          >
            {getStatusLabel(item.status)}
          </Text>
        </View>
      </View>

      <View style={styles.cardBody}>
        <Text style={styles.cardTime}>
          Horário: {item.schedule ? formatHour(item.schedule.hour) : '-'}
        </Text>
        <Text style={styles.cardId}>Reserva #{item.id.slice(0, 8)}</Text>
      </View>

      {item.status === 'ATIVA' && (
        <TouchableOpacity
          style={styles.cancelButton}
          onPress={() => handleCancel(item)}
          disabled={cancellingId === item.id}
        >
          <Text style={styles.cancelButtonText}>
            {cancellingId === item.id ? 'Cancelando...' : 'Cancelar Reserva'}
          </Text>
        </TouchableOpacity>
      )}
    </View>
  );

  if (loading) {
    return (
      <View style={styles.container}>
        <Header title="Minhas Reservas" />
        <LoadingSpinner message="Carregando reservas..." />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Header title="Minhas Reservas" />

      <FlatList
        data={reservations}
        keyExtractor={(item) => item.id}
        renderItem={renderReservation}
        contentContainerStyle={styles.list}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={handleRefresh} />
        }
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <Text style={styles.emptyIcon}>📋</Text>
            <Text style={styles.emptyText}>Nenhuma reserva encontrada</Text>
            <Text style={styles.emptySubtext}>
              Faça uma reserva no calendário
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  list: {
    padding: 16,
  },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    elevation: 1,
    boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  cardDate: {
    fontSize: 16,
    fontWeight: '700',
    color: Colors.text,
  },
  statusBadge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 8,
  },
  statusText: {
    fontSize: 12,
    fontWeight: '600',
  },
  cardBody: {
    marginBottom: 12,
  },
  cardTime: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  cardId: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  cancelButton: {
    backgroundColor: `${Colors.error}10`,
    borderWidth: 1,
    borderColor: `${Colors.error}40`,
    borderRadius: 8,
    paddingVertical: 10,
    alignItems: 'center',
  },
  cancelButtonText: {
    color: Colors.error,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    alignItems: 'center',
    padding: 60,
  },
  emptyIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  emptyText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.text,
    marginBottom: 8,
  },
  emptySubtext: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
});
