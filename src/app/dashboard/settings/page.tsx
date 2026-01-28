'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';
import { useTheme } from 'next-themes';
import { Shield, LogOut, Bell, Moon, Mail, Lock } from 'lucide-react';
import { useState, useEffect } from 'react';

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const { theme, setTheme } = useTheme();
  const [notifications, setNotifications] = useState(true);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6 p-4 md:p-8 pt-8">
      <div>
        <h1 className="text-3xl font-bold">Configuración</h1>
        <p className="text-gray-600 dark:text-gray-400">Gestiona tu perfil y preferencias</p>
      </div>

      <div className="grid gap-6 max-w-2xl">
        {/* Perfil */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Mail className="h-5 w-5" />
              Perfil
            </CardTitle>
            <CardDescription>Información de tu cuenta</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">Email</label>
              <p className="text-gray-900 dark:text-gray-100 font-medium">{user?.email}</p>
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 uppercase">ID de Usuario</label>
              <p className="text-gray-900 dark:text-gray-100 font-medium">#{user?.id}</p>
            </div>
          </CardContent>
        </Card>

        {/* Preferencias */}
        <Card>
          <CardHeader>
            <CardTitle>Preferencias</CardTitle>
            <CardDescription>Personaliza tu experiencia</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Bell className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-sm">Notificaciones</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Alertas de renovaciones</p>
                </div>
              </div>
              <input
                type="checkbox"
                checked={notifications}
                onChange={(e) => setNotifications(e.target.checked)}
                className="h-4 w-4 cursor-pointer"
              />
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-gray-50 dark:bg-gray-800">
              <div className="flex items-center gap-3">
                <Moon className="h-5 w-5 text-purple-600" />
                <div>
                  <p className="font-medium text-sm">Modo Oscuro</p>
                  <p className="text-xs text-gray-600 dark:text-gray-400">Cambia la apariencia</p>
                </div>
              </div>
              {mounted && (
                <input
                  type="checkbox"
                  checked={theme === 'dark'}
                  onChange={(e) => setTheme(e.target.checked ? 'dark' : 'light')}
                  className="h-4 w-4 cursor-pointer"
                />
              )}
            </div>
          </CardContent>
        </Card>

        {/* Seguridad */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="h-5 w-5" />
              Seguridad
            </CardTitle>
            <CardDescription>Opciones de seguridad de tu cuenta</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="outline" className="w-full justify-start">
              <Lock className="h-4 w-4 mr-2" />
              Cambiar Contraseña
            </Button>
          </CardContent>
        </Card>

        {/* Cerrar Sesión */}
        <Card className="border-red-200 dark:border-red-900/30">
          <CardHeader>
            <CardTitle className="text-red-600 dark:text-red-500">Cerrar Sesión</CardTitle>
            <CardDescription>Termina tu sesión actual</CardDescription>
          </CardHeader>
          <CardContent>
            <Button variant="destructive" onClick={logout} className="w-full">
              <LogOut className="h-4 w-4 mr-2" />
              Cerrar Sesión
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
