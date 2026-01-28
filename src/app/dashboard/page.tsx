'use client';

import { useAuth } from '@/hooks/useAuth';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { 
  DollarSign, 
  TrendingUp, 
  Calendar,
  Plus,
  AlertCircle
} from 'lucide-react';
import Link from 'next/link';
import { formatCurrency, getDaysUntilRenewal, calculateCategoryTotals } from '@/lib/utils';
import { useMemo } from 'react';

export default function DashboardPage() {
  const { user } = useAuth();
  const { subscriptions, isLoading } = useSubscriptions();

  const stats = useMemo(() => {
    if (!subscriptions.length) {
      return {
        gastoTotal: 0,
        ahorrosPotenciales: 0,
        proximoCobro: null,
        totalSuscripciones: 0,
      };
    }

    const gastoTotal = subscriptions.reduce((sum, sub) => sum + sub.precio, 0);
    
    // Calcular próximo cobro
    const sortedByDate = [...subscriptions].sort((a, b) => {
      const daysA = getDaysUntilRenewal(a.fechaRenovacion);
      const daysB = getDaysUntilRenewal(b.fechaRenovacion);
      return daysA - daysB;
    });
    
    const nextSub = sortedByDate[0];
    const proximoCobro = nextSub ? {
      nombre: nextSub.nombre,
      monto: nextSub.precio,
      dias: getDaysUntilRenewal(nextSub.fechaRenovacion),
    } : null;

    return {
      gastoTotal,
      ahorrosPotenciales: gastoTotal * 0.15, // 15% estimado de ahorro
      proximoCobro,
      totalSuscripciones: subscriptions.length,
    };
  }, [subscriptions]);

  if (isLoading) {
    return (
      <div className="p-8">
        <div className="animate-pulse space-y-4">
          <div className="h-8 bg-gray-200 rounded w-1/4"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-32 bg-gray-200 rounded"></div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 pt-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
        <div>
          <h1 className="text-3xl font-bold mb-2">Dashboard</h1>
          <p className="text-gray-600 dark:text-gray-400">
            Bienvenido de vuelta, {user?.email?.split('@')[0]} 👋
          </p>
        </div>
        <Link href="/dashboard/subscriptions">
          <Button size="lg" className="mt-4 md:mt-0">
            <Plus className="h-5 w-5 mr-2" />
            Nueva Suscripción
          </Button>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <StatCard
          title="Gasto Total Este Mes"
          value={formatCurrency(stats.gastoTotal)}
          icon={<DollarSign className="h-8 w-8" />}
          color="purple"
        />
        <StatCard
          title="Ahorro Potencial"
          value={formatCurrency(stats.ahorrosPotenciales)}
          icon={<TrendingUp className="h-8 w-8" />}
          color="green"
          subtitle="Optimizando planes"
        />
        <StatCard
          title={stats.proximoCobro ? `En ${stats.proximoCobro.dias} días` : 'Sin cobros próximos'}
          value={stats.proximoCobro ? formatCurrency(stats.proximoCobro.monto) : '$0'}
          icon={<Calendar className="h-8 w-8" />}
          color="blue"
          subtitle={stats.proximoCobro?.nombre}
        />
      </div>

      {/* Alert if needed */}
      {stats.proximoCobro && stats.proximoCobro.dias <= 2 && (
        <div className="mb-6 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 text-red-600 dark:text-red-400 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-900 dark:text-red-100">
                ¡Cobro Próximo!
              </h3>
              <p className="text-sm text-red-700 dark:text-red-300 mt-1">
                Se cobrará {formatCurrency(stats.proximoCobro.monto)} por {stats.proximoCobro.nombre} en {stats.proximoCobro.dias} día{stats.proximoCobro.dias !== 1 ? 's' : ''}.
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Chart */}
        <Card>
          <CardHeader>
            <CardTitle>Evolución de Gastos</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-64 bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-lg flex items-center justify-center">
              <div className="text-center">
                <TrendingUp className="h-12 w-12 text-purple-600 mx-auto mb-2" />
                <p className="text-gray-600 dark:text-gray-400">Gasto mensual: {formatCurrency(stats.gastoTotal)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Recent Subscriptions */}
        <Card>
          <CardHeader>
            <CardTitle>Suscripciones Activas</CardTitle>
          </CardHeader>
          <CardContent>
            {subscriptions.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-gray-500 mb-4">No tienes suscripciones aún</p>
                <Link href="/dashboard/subscriptions">
                  <Button>Agregar Primera Suscripción</Button>
                </Link>
              </div>
            ) : (
              <div className="space-y-2">
                {subscriptions.slice(0, 5).map((sub) => (
                  <div key={sub.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <div className="flex items-center gap-2">
                      <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-white font-bold text-xs">
                        {sub.logo || sub.nombre.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-sm">{sub.nombre}</p>
                        <p className="text-xs text-gray-500">
                          {getDaysUntilRenewal(sub.fechaRenovacion)} días restantes
                        </p>
                      </div>
                    </div>
                    <span className="font-semibold text-sm">{formatCurrency(sub.precio)}</span>
                  </div>
                ))}
                {subscriptions.length > 5 && (
                  <Link href="/dashboard/subscriptions">
                    <Button variant="ghost" className="w-full text-sm h-8">
                      Ver todas ({subscriptions.length})
                    </Button>
                  </Link>
                )}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

function StatCard({ 
  title, 
  value, 
  icon, 
  color,
  subtitle 
}: { 
  title: string; 
  value: string; 
  icon: React.ReactNode; 
  color: string;
  subtitle?: string;
}) {
  const colorClasses = {
    purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
    green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
    blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  }[color];

  return (
    <Card>
      <CardContent className="pt-4 pb-4">
        <div className="flex items-center justify-between gap-3">
          <div className="flex-1">
            <p className="text-xs text-gray-600 dark:text-gray-400 mb-0.5">{title}</p>
            <p className="text-2xl font-bold mb-0.5">{value}</p>
            {subtitle && (
              <p className="text-xs text-gray-500 dark:text-gray-400">{subtitle}</p>
            )}
          </div>
          <div className={`p-2 rounded-lg flex-shrink-0 ${colorClasses}`}>
            <div className="h-6 w-6">{icon}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
