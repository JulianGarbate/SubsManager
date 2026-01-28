export interface User {
  id: number;
  email: string;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials {
  email: string;
  password: string;
  confirmPassword?: string;
}

export interface AuthResponse {
  token: string;
}

export interface Subscription {
  id: number;
  nombre: string;
  precio: number;
  fechaRenovacion: string;
  userId: number;
  categoria?: string;
  moneda?: string;
  ciclo?: 'mensual' | 'anual';
  logo?: string;
  color?: string;
  notificacionDias?: number;
  activa?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface CreateSubscriptionData {
  nombre: string;
  precio: number;
  fechaRenovacion: string;
  categoria?: string;
  moneda?: string;
  ciclo?: 'mensual' | 'anual';
  logo?: string;
  color?: string;
  notificacionDias?: number;
}

export interface DashboardStats {
  gastoTotal: number;
  ahorrosPotenciales: number;
  proximoCobro: {
    nombre: string;
    monto: number;
    dias: number;
  } | null;
  totalSuscripciones: number;
}

export interface CategoryBreakdown {
  categoria: string;
  total: number;
  cantidad: number;
}

export type Currency = 'USD' | 'EUR' | 'MXN' | 'ARS';

export interface UserPreferences {
  moneda: Currency;
  zonaHoraria: string;
  notificacionesEmail: boolean;
  notificacionesPush: boolean;
  diasAnticipacion: number;
}
