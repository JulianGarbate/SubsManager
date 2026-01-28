# 🚀 Guía de Inicio Rápido

## Instalación en 5 pasos

### 1. Instalar dependencias
```bash
npm install
```

### 2. Configurar variables de entorno
Crear archivo `.env.local`:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### 3. Asegurarse de que el backend esté corriendo
El backend debe estar escuchando en el puerto 3001 (o el configurado en `.env.local`)

### 4. Iniciar el servidor de desarrollo
```bash
npm run dev
```

### 5. Abrir en el navegador
```
http://localhost:3000
```

## Primeros Pasos

1. **Crear una cuenta**: Ve a `/register` y crea tu cuenta
2. **Iniciar sesión**: Ve a `/login` con tus credenciales
3. **Agregar suscripción**: Click en "Nueva Suscripción" en el dashboard
4. **Explorar**: Navega por el dashboard, reportes y configuración

## Estructura de Rutas

- `/` - Landing page
- `/login` - Iniciar sesión
- `/register` - Crear cuenta
- `/dashboard` - Dashboard principal (requiere auth)
- `/dashboard/subscriptions` - Lista de suscripciones (requiere auth)
- `/dashboard/reports` - Reportes y análisis (requiere auth)
- `/dashboard/settings` - Configuración (requiere auth)

## Comandos Útiles

```bash
# Desarrollo
npm run dev

# Producción
npm run build
npm run start

# Linting
npm run lint

# Type checking
npm run type-check
```

## Solución de Problemas Comunes

### Error de conexión con el backend
- Verificar que el backend esté corriendo
- Verificar `NEXT_PUBLIC_API_URL` en `.env.local`

### Token inválido
- Limpiar localStorage: abrir consola del navegador y ejecutar `localStorage.clear()`
- Cerrar sesión y volver a iniciar

### Módulo no encontrado
- Borrar `node_modules` y `.next`
- Ejecutar `npm install` nuevamente

## Estructura de Datos

### Usuario
```typescript
{
  id: number;
  email: string;
}
```

### Suscripción
```typescript
{
  id: number;
  nombre: string;
  precio: number;
  fechaRenovacion: string;
  userId: number;
  categoria?: string;
  moneda?: string;
  ciclo?: 'mensual' | 'anual';
}
```

## Próximos Pasos

1. Personalizar colores en `globals.css`
2. Agregar más servicios en `constants/index.ts`
3. Implementar notificaciones por email
4. Configurar deployment en Vercel

¡Listo para empezar! 🎉
