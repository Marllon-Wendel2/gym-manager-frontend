import axios, { AxiosInstance } from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { AuthResponse, LoginData, RegisterData, CalendarResponse, Reservation } from '../types';

// ⭐ Use uma variável de ambiente ou constante para a URL
const API_URL = 'https://trippant-samira-shiny.ngrok-free.dev';

const api: AxiosInstance = axios.create({
  baseURL: API_URL,
  timeout: 30000, // Aumentei para 30 segundos (rede móvel pode ser mais lenta)
  headers: {
    'Content-Type': 'application/json',
    // ⭐⭐⭐ ADICIONE ESTE HEADER PARA PULAR O AVISO DO NGROK ⭐⭐⭐
    'ngrok-skip-browser-warning': 'true',
    // User-Agent realista para dispositivos móveis
    'User-Agent': 'Mozilla/5.0 (Linux; Android 13; SM-G998B) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/116.0.0.0 Mobile Safari/537.36',
  },
});

// Interceptor para adicionar token
api.interceptors.request.use(
  async (config) => {
    const token = await AsyncStorage.getItem('@gym:token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    // Adicionar também em cada requisição individual
    config.headers['ngrok-skip-browser-warning'] = 'true';
    return config;
  },
  (error) => Promise.reject(error)
);

// Interceptor para tratar erros e refresh token
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    // Log detalhado para debug
    console.error('❌ API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      status: error.response?.status,
      message: error.message,
      data: error.response?.data,
    });

    if (error.response?.status === 401) {
      // Token expirou ou inválido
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