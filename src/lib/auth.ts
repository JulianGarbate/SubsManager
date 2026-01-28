import apiClient from './api-client';
import type { LoginCredentials, RegisterCredentials, AuthResponse, User } from '@/types';

export const authService = {
  async register(credentials: RegisterCredentials): Promise<User> {
    const { data } = await apiClient.post<User>('/auth/register', credentials);
    return data;
  },

  async login(credentials: LoginCredentials): Promise<string> {
    const { data } = await apiClient.post<AuthResponse>('/auth/login', credentials);
    localStorage.setItem('token', data.token);
    return data.token;
  },

  async getCurrentUser(): Promise<User> {
    const { data } = await apiClient.get<User>('/auth/me');
    return data;
  },

  logout(): void {
    localStorage.removeItem('token');
    window.location.href = '/login';
  },

  getToken(): string | null {
    return localStorage.getItem('token');
  },

  isAuthenticated(): boolean {
    return !!this.getToken();
  },
};
