# SubsManager - Frontend en Next.js 15

## 🚀 Descripción

SubsManager es una aplicación moderna para gestionar suscripciones, construida con Next.js 15, React 19, TypeScript y Tailwind CSS. Permite a los usuarios mantener control total de todas sus suscripciones, recibir alertas antes de cada cobro y analizar sus gastos mensuales.

## ✨ Características

### Funcionalidades Implementadas

#### 1. **Autenticación**
- ✅ Login y Registro con validación en tiempo real
- ✅ Gestión de sesiones con JWT
- ✅ Protección de rutas privadas
- ✅ Recuperación de contraseña (preparado para implementar)

#### 2. **Dashboard Principal**
- ✅ Métricas clave en tiempo real:
  - Gasto total del mes
  - Ahorro potencial
  - Próximo cobro más cercano
- ✅ Gráfico de evolución de gastos (6 meses)
- ✅ Alertas críticas para cobros inminentes
- ✅ Lista de suscripciones activas

#### 3. **Gestión de Suscripciones**
- ✅ CRUD completo (Crear, Leer, Actualizar, Eliminar)
- ✅ Base de datos de servicios populares pre-cargados
- ✅ Buscador y filtros por categoría
- ✅ Configuración de alertas personalizadas
- ✅ Soporte para múltiples monedas

#### 4. **Reportes y Análisis**
- ✅ Desglose por categoría (gráfico de dona)
- ✅ Proyección anual de gastos
- ✅ Sugerencias de optimización
- ✅ Exportación de datos

#### 5. **Configuración**
- ✅ Preferencias de usuario
- ✅ Configuración de notificaciones
- ✅ Cambio de moneda y zona horaria
- ✅ Tema claro/oscuro

## 🛠 Tecnologías Utilizadas

### Core
- **Next.js 15** - Framework de React con App Router
- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estático
- **Tailwind CSS** - Estilos utilitarios

### State Management & Data Fetching
- **TanStack Query (React Query)** - Cache y sincronización de datos
- **Axios** - Cliente HTTP

### UI Components
- **Lucide React** - Iconos
- **Chart.js + React-Chartjs-2** - Gráficos
- **Sonner** - Notificaciones toast
- **Framer Motion** - Animaciones

### Forms & Validation
- **React Hook Form** - Manejo de formularios
- **Zod** - Validación de schemas

### Utilities
- **date-fns** - Manejo de fechas
- **clsx + tailwind-merge** - Utilidades de clases CSS

## 📦 Instalación

### Prerrequisitos
- Node.js 18+ 
- npm, yarn, pnpm o bun
- Backend corriendo en `http://localhost:3001` (o configurar en `.env.local`)

### Pasos

1. **Clonar o descomprimir el proyecto**
```bash
cd subscription-manager-frontend
```

2. **Instalar dependencias**
```bash
npm install
# o
yarn install
# o
pnpm install
```

3. **Configurar variables de entorno**

Crear un archivo `.env.local` en la raíz:
```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

4. **Iniciar el servidor de desarrollo**
```bash
npm run dev
# o
yarn dev
# o
pnpm dev
```

5. **Abrir en el navegador**
```
http://localhost:3000
```

## 📁 Estructura del Proyecto

```
src/
├── app/                          # App Router de Next.js
│   ├── dashboard/               # Rutas protegidas del dashboard
│   │   ├── layout.tsx          # Layout con sidebar
│   │   ├── page.tsx            # Dashboard principal
│   │   ├── subscriptions/      # Gestión de suscripciones
│   │   ├── reports/            # Reportes y análisis
│   │   └── settings/           # Configuración
│   ├── login/                  # Página de login
│   ├── register/               # Página de registro
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── providers.tsx           # Context providers
│   └── globals.css             # Estilos globales
├── components/
│   └── ui/                     # Componentes reutilizables
│       ├── button.tsx
│       ├── input.tsx
│       ├── card.tsx
│       └── ...
├── hooks/                      # Custom hooks
│   ├── useAuth.ts             # Hook de autenticación
│   └── useSubscriptions.ts    # Hook de suscripciones
├── lib/                        # Utilidades y configuración
│   ├── api-client.ts          # Cliente Axios
│   ├── auth.ts                # Servicios de auth
│   ├── subscriptions.ts       # Servicios de suscripciones
│   └── utils.ts               # Funciones helper
├── types/                      # Tipos TypeScript
│   └── index.ts
└── constants/                  # Constantes de la app
    └── index.ts
```

## 🔌 Integración con el Backend

### Endpoints Utilizados

El frontend consume los siguientes endpoints del backend:

#### Autenticación
```typescript
POST /auth/register
Body: { email: string, password: string }
Response: { id: number, email: string }

POST /auth/login
Body: { email: string, password: string }
Response: { token: string }

GET /auth/me
Headers: { Authorization: "Bearer <token>" }
Response: { id: number, email: string }
```

#### Suscripciones
```typescript
GET /subscripciones/:userId
Response: Subscription[]

POST /subscripciones
Body: { nombre, precio, fechaRenovacion, ... }
Response: Subscription

DELETE /subscripciones/:id
Response: 204 No Content
```

### Modificaciones Sugeridas al Backend

Para aprovechar todas las características del frontend, se recomienda:

1. **Agregar campos al modelo Subscription**:
```prisma
model Subscripcion {
  id                Int      @id @default(autoincrement())
  nombre            String
  precio            Float
  fechaRenovacion   DateTime
  userId            Int
  categoria         String?
  moneda            String   @default("USD")
  ciclo             String   @default("mensual")
  logo              String?
  color             String?
  notificacionDias  Int      @default(5)
  activa            Boolean  @default(true)
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt
  user              User     @relation(fields: [userId], references: [id])
}
```

2. **Agregar endpoint de actualización**:
```typescript
PUT /subscripciones/:id
Body: Partial<Subscription>
Response: Subscription
```

3. **Mejorar la variable JWT_SECRET**:
```typescript
const JWT_SECRET = process.env.JWT_SECRET || process.env.JWT;
```

## 🎨 Personalización

### Cambiar Colores del Tema

Editar `src/app/globals.css`:
```css
:root {
  --primary: 262 83% 58%;  /* Cambiar color primario */
  /* ... otros colores */
}
```

### Agregar Nuevos Servicios

Editar `src/constants/index.ts`:
```typescript
export const POPULAR_SERVICES = [
  { 
    name: 'Nuevo Servicio', 
    logo: '🎯',
    color: '#FF6B6B',
    categoria: 'Entretenimiento',
    precioBase: 9.99
  },
  // ...
];
```

### Cambiar Moneda por Defecto

Editar en `src/lib/utils.ts`:
```typescript
export function formatCurrency(amount: number, currency: string = 'MXN'): string {
  // ...
}
```

## 🚀 Deployment

### Vercel (Recomendado)

1. Push el código a GitHub
2. Conectar el repositorio en Vercel
3. Configurar variables de entorno:
   - `NEXT_PUBLIC_API_URL=https://tu-backend.com`
4. Deploy automático

### Otras Plataformas

El proyecto es compatible con cualquier plataforma que soporte Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 📝 Scripts Disponibles

```bash
npm run dev       # Iniciar servidor de desarrollo
npm run build     # Construir para producción
npm run start     # Iniciar servidor de producción
npm run lint      # Ejecutar linter
npm run type-check # Verificar tipos TypeScript
```

## 🐛 Troubleshooting

### El frontend no se conecta al backend

1. Verificar que el backend esté corriendo
2. Verificar la variable `NEXT_PUBLIC_API_URL` en `.env.local`
3. Verificar CORS en el backend:
```typescript
app.use(cors({
  origin: 'http://localhost:3000',
  credentials: true
}));
```

### Error de autenticación

1. Verificar que `JWT_SECRET` esté configurado en el backend
2. Limpiar localStorage: `localStorage.clear()`
3. Reiniciar sesión

### Gráficos no se muestran

1. Verificar que Chart.js esté instalado correctamente
2. Reiniciar el servidor de desarrollo

## 🤝 Próximas Mejoras

- [ ] Autenticación con Google/Apple
- [ ] Notificaciones push
- [ ] Modo offline con PWA
- [ ] Exportación de reportes a PDF/Excel
- [ ] Compartir suscripciones con familia
- [ ] Integración con APIs de servicios populares
- [ ] Machine Learning para sugerencias personalizadas
- [ ] App móvil nativa (React Native)

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la Licencia MIT.

## 👨‍💻 Autor

Desarrollado con ❤️ usando Next.js 15 y las últimas tecnologías web.

---

**¿Necesitas ayuda?** Abre un issue en el repositorio o contacta al equipo de desarrollo.
