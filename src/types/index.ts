export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'ADMIN' | 'CLIENTE';  // ← maiúsculas como no backend
  createdAt: string;
  updatedAt?: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  name: string;
  password: string;
  phone?: string;
}

export interface HourSlot {
  hour: number;              // ← hora (6, 7, 8...)
  scheduleId: string;        // ← ID do schedule
  isAvailable: boolean;      // ← pode reservar?
  isBlocked: boolean;        // ← admin bloqueou?
  isBooked: boolean;         // ← já reservado?
  reservationId?: string;    // ← ID da reserva se existir
}

export interface DaySchedule {
  date: string;              // ← YYYY-MM-DD
  isFullyBlocked: boolean;   // ← dia todo bloqueado?
  hours: HourSlot[];         // ← array de horários
}

export interface CalendarResponse {
  success: boolean;
  startDate: string;
  endDate: string;
  days: DaySchedule[];
}

// ⭐ Reserva (conforme backend)
export interface Reservation {
  id: string;
  userId: string;
  scheduleId: string;
  status: 'ATIVA' | 'CANCELADA' | 'CONCLUIDA';
  reservedAt: string;
  canceledAt?: string;
  canceledBy?: string;
  schedule?: {
    id: string;
    date: string;
    hour: number;
    isBlocked: boolean;
    isBooked: boolean;
  };
}

export interface ApiError {
  message: string;
  statusCode: number;
  error?: string;
}