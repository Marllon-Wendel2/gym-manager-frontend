import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, LoginData, RegisterData, CalendarResponse, Reservation } from '../types';

const API_URL = 'http://localhost:3000';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('@gym:token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      await AsyncStorage.removeItem('@gym:token');
      await AsyncStorage.removeItem('@gym:user');
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (data: LoginData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/login', data);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post<AuthResponse>('/auth/register', data);
    return response.data;
  },
};

export const schedulesApi = {
  getCalendar: async (): Promise<CalendarResponse> => {
    const response = await api.get<CalendarResponse>('/schedules/calendar');
    return response.data;
  },
};

export const reservationsApi = {
  create: async (scheduleId: string): Promise<Reservation> => {
    const response = await api.post<Reservation>('/reservations', { scheduleId });
    return response.data;
  },

  getMyReservations: async (): Promise<Reservation[]> => {
    const response = await api.get<Reservation[]>('/reservations/my-reservations');
    return response.data;
  },

  cancel: async (id: string): Promise<Reservation> => {
    const response = await api.patch<Reservation>(`/reservations/${id}/cancel`);
    return response.data;
  },
};

export default api;
