export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  role: 'user' | 'admin';
  createdAt: string;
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

export interface ScheduleTimeSlot {
  id: string;
  time: string;
  available: boolean;
  isBlocked: boolean;
  hasReservation: boolean;
}

export interface DaySchedule {
  date: string;
  dayOfWeek: string;
  slots: ScheduleTimeSlot[];
}

export interface CalendarResponse {
  schedules: DaySchedule[];
  currentWeekStart: string;
  currentWeekEnd: string;
}

export interface Reservation {
  id: string;
  scheduleId: string;
  userId: string;
  date: string;
  time: string;
  status: 'active' | 'cancelled' | 'completed';
  createdAt: string;
}

export interface ApiError {
  message: string;
  statusCode: number;
}
