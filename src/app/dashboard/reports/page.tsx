'use client';

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { formatCurrency } from '@/lib/utils';

export default function ReportsPage() {
  const { subscriptions, isLoading } = useSubscriptions();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  const totalMensual = subscriptions.reduce((sum, sub) => sum + sub.precio, 0);
  const totalAnual = totalMensual * 12;

  return (
    <div className="space-y-6 p-4 md:p-8 pt-8">
      <div>
        <h1 className="text-3xl font-bold">Reportes</h1>
        <p className="text-gray-600 dark:text-gray-400">Análisis de tus suscripciones</p>
      </div>

      <div className="grid md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Gasto Mensual Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalMensual)}</div>
            <p className="text-sm text-gray-500 mt-2">Basado en {subscriptions.length} suscripciones</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Gasto Anual Estimado</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{formatCurrency(totalAnual)}</div>
            <p className="text-sm text-gray-500 mt-2">Si continúan igual</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Suscripciones Activas</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{subscriptions.length}</div>
            <p className="text-sm text-gray-500 mt-2">Servicios activos</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Desglose por Servicio</CardTitle>
          <CardDescription>Costo individual de cada suscripción</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {subscriptions.length === 0 ? (
              <p className="text-gray-500">Sin suscripciones para mostrar</p>
            ) : (
              subscriptions.map((sub) => (
                <div key={sub.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded">
                  <span className="font-medium">{sub.nombre}</span>
                  <span className="font-semibold">{formatCurrency(sub.precio)}/mes</span>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
