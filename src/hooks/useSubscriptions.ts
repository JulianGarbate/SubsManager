'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { subscriptionService } from '@/lib/subscriptions';
import type { Subscription, CreateSubscriptionData } from '@/types';
import { toast } from 'sonner';

export function useSubscriptions() {
  const queryClient = useQueryClient();

  const { data: subscriptions = [], isLoading, error } = useQuery<Subscription[]>({
    queryKey: ['subscriptions'],
    queryFn: () => subscriptionService.getAll(),
  });

  const createMutation = useMutation({
    mutationFn: (data: CreateSubscriptionData) => subscriptionService.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Suscripción creada exitosamente');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || 'Error al crear la suscripción';
      toast.error(errorMessage);
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateSubscriptionData> }) =>
      subscriptionService.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Suscripción actualizada exitosamente');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || 'Error al actualizar la suscripción';
      toast.error(errorMessage);
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (id: number) => subscriptionService.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['subscriptions'] });
      toast.success('Suscripción eliminada exitosamente');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || 'Error al eliminar la suscripción';
      toast.error(errorMessage);
    },
  });

  return {
    subscriptions,
    isLoading,
    error,
    createSubscription: createMutation.mutate,
    updateSubscription: updateMutation.mutate,
    deleteSubscription: deleteMutation.mutate,
    isCreating: createMutation.isPending,
    isUpdating: updateMutation.isPending,
    isDeleting: deleteMutation.isPending,
  };
}
