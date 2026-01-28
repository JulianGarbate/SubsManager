'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { authService } from '@/lib/auth';
import type { LoginCredentials, RegisterCredentials, User } from '@/types';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

export function useAuth() {
  const router = useRouter();
  const queryClient = useQueryClient();

  const { data: user, isLoading } = useQuery<User | null>({
    queryKey: ['currentUser'],
    queryFn: async () => {
      try {
        if (!authService.isAuthenticated()) {
          return null;
        }
        return await authService.getCurrentUser();
      } catch (error) {
        return null;
      }
    },
    retry: false,
  });

  const loginMutation = useMutation({
    mutationFn: (credentials: LoginCredentials) => authService.login(credentials),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUser'] });
      toast.success('¡Bienvenido de vuelta!');
      router.push('/dashboard');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || 'Credenciales inválidas';
      toast.error(errorMessage);
    },
  });

  const registerMutation = useMutation({
    mutationFn: (credentials: RegisterCredentials) => authService.register(credentials),
    onSuccess: () => {
      toast.success('Cuenta creada exitosamente. Por favor inicia sesión.');
      router.push('/login');
    },
    onError: (error: any) => {
      const errorMessage = error?.response?.data?.error || 'Error al crear la cuenta';
      toast.error(errorMessage);
    },
  });

  const logout = () => {
    authService.logout();
    queryClient.clear();
    toast.success('Sesión cerrada');
  };

  return {
    user,
    isLoading,
    isAuthenticated: !!user,
    login: loginMutation.mutate,
    register: registerMutation.mutate,
    logout,
    isLoggingIn: loginMutation.isPending,
    isRegistering: registerMutation.isPending,
  };
}
