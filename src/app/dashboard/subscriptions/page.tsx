'use client';

import { useAuth } from '@/hooks/useAuth';
import { useSubscriptions } from '@/hooks/useSubscriptions';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Plus, Edit, Trash2, AlertCircle } from 'lucide-react';
import { useState } from 'react';
import { formatCurrency } from '@/lib/utils';

export default function SubscriptionsPage() {
  const { user } = useAuth();
  const { subscriptions, isLoading, createSubscription, deleteSubscription, isDeleting } = useSubscriptions();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    nombre: '',
    precio: '',
    fechaRenovacion: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.nombre && formData.precio && formData.fechaRenovacion) {
      createSubscription({
        nombre: formData.nombre,
        precio: parseFloat(formData.precio),
        fechaRenovacion: formData.fechaRenovacion,
      });
      setFormData({ nombre: '', precio: '', fechaRenovacion: '' });
      setShowForm(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 p-4 md:p-8 pt-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Mis Suscripciones</h1>
          <p className="text-gray-600 dark:text-gray-400">Gestiona todas tus suscripciones aquí</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)}>
          <Plus className="h-4 w-4 mr-2" />
          Nueva Suscripción
        </Button>
      </div>

      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Nueva Suscripción</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="text-sm font-medium">Nombre</label>
                <Input
                  placeholder="Netflix, Spotify, etc."
                  value={formData.nombre}
                  onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Precio</label>
                <Input
                  type="number"
                  step="0.01"
                  placeholder="9.99"
                  value={formData.precio}
                  onChange={(e) => setFormData({ ...formData, precio: e.target.value })}
                />
              </div>
              <div>
                <label className="text-sm font-medium">Fecha de Renovación</label>
                <Input
                  type="date"
                  value={formData.fechaRenovacion}
                  onChange={(e) => setFormData({ ...formData, fechaRenovacion: e.target.value })}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit">Guardar</Button>
                <Button type="button" variant="outline" onClick={() => setShowForm(false)}>
                  Cancelar
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      <div className="grid gap-4">
        {subscriptions.length === 0 ? (
          <Card className="p-8 text-center">
            <AlertCircle className="h-12 w-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">No tienes suscripciones aún</p>
          </Card>
        ) : (
          subscriptions.map((sub) => (
            <Card key={sub.id}>
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold">{sub.nombre}</h3>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      Renova: {new Date(sub.fechaRenovacion).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{formatCurrency(sub.precio)}</p>
                    <Button
                      size="sm"
                      variant="destructive"
                      onClick={() => deleteSubscription(sub.id)}
                      disabled={isDeleting}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))
        )}
      </div>
    </div>
  );
}
