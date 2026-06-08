import {
  format,
  startOfWeek,
  endOfWeek,
  addDays,
  subDays,
  isSameDay,
  parseISO,
} from 'date-fns';
import { ptBR } from 'date-fns/locale';

export const getWeekDays = (baseDate: Date): Date[] => {
  const start = startOfWeek(baseDate, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

export const formatDateBR = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'dd/MM/yyyy', { locale: ptBR });
};

export const formatTimeBR = (date: Date | string): string => {
  const d = typeof date === 'string' ? parseISO(date) : date;
  return format(d, 'HH:mm', { locale: ptBR });
};

export const getDayName = (date: Date): string => {
  return format(date, 'EEE', { locale: ptBR });
};

export const getDayNumber = (date: Date): string => {
  return format(date, 'dd', { locale: ptBR });
};

export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

export const getWeekRange = (baseDate: Date) => {
  const start = startOfWeek(baseDate, { weekStartsOn: 1 });
  const end = endOfWeek(baseDate, { weekStartsOn: 1 });
  return {
    start: format(start, 'yyyy-MM-dd'),
    end: format(end, 'yyyy-MM-dd'),
  };
};

export const nextWeek = (date: Date): Date => {
  return addDays(date, 7);
};

export const prevWeek = (date: Date): Date => {
  return subDays(date, 7);
};

export const formatRelativeDay = (date: Date): string => {
  if (isToday(date)) return 'Hoje';
  return getDayName(date);
};

export const formatHour = (hour: number): string => {
  return `${String(hour).padStart(2, '0')}:00`;
};
