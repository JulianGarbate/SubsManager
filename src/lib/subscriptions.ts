import apiClient from './api-client';
import type { Subscription, CreateSubscriptionData } from '@/types';

export const subscriptionService = {
  async getAll(): Promise<Subscription[]> {
    const { data } = await apiClient.get<Subscription[]>(`/subscripciones`);
    return data;
  },

  async create(subscription: CreateSubscriptionData): Promise<Subscription> {
    const { data } = await apiClient.post<Subscription>('/subscripciones', subscription);
    return data;
  },

  async update(id: number, subscription: Partial<CreateSubscriptionData>): Promise<Subscription> {
    const { data } = await apiClient.put<Subscription>(`/subscripciones/${id}`, subscription);
    return data;
  },

  async delete(id: number): Promise<void> {
    await apiClient.delete(`/subscripciones/${id}`);
  },

  async getById(id: number): Promise<Subscription> {
    const { data } = await apiClient.get<Subscription>(`/subscripciones/${id}`);
    return data;
  },
};
