import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/Logo';
import { 
  Bell, 
  BarChart3, 
  Shield, 
  Smartphone, 
  TrendingUp,
  CheckCircle,
  ArrowRight
} from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <nav className="flex items-center justify-between">
          <Logo size="md" />
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost">Iniciar Sesión</Button>
            </Link>
            <Link href="/register">
              <Button>Comenzar Gratis</Button>
            </Link>
          </div>
        </nav>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-purple-600 via-blue-600 to-purple-600 bg-clip-text text-transparent">
            Controla tus Suscripciones
            <br />
            Ahorra Dinero
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
            Mantén el control total de todas tus suscripciones en un solo lugar. 
            Recibe alertas antes de cada cobro y descubre cuánto realmente gastas.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/register">
              <Button size="lg" className="text-lg px-8">
                Empezar Gratis
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/demo">
              <Button size="lg" variant="outline" className="text-lg px-8">
                Ver Demo
              </Button>
            </Link>
          </div>
        </div>

        {/* Demo Image Placeholder */}
        <div className="mt-16 max-w-5xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl p-8 border border-gray-200 dark:border-gray-700">
            <div className="aspect-video bg-gradient-to-br from-purple-100 to-blue-100 dark:from-purple-900/30 dark:to-blue-900/30 rounded-lg flex items-center justify-center">
              <Smartphone className="h-24 w-24 text-purple-600 dark:text-purple-400" />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
          Todo lo que necesitas en un solo lugar
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <FeatureCard
            icon={<Bell className="h-8 w-8" />}
            title="Alertas Inteligentes"
            description="Recibe notificaciones antes de cada cobro para que nunca te sorprendan."
          />
          <FeatureCard
            icon={<BarChart3 className="h-8 w-8" />}
            title="Dashboard Completo"
            description="Visualiza tus gastos con gráficos claros y proyecciones anuales."
          />
          <FeatureCard
            icon={<Shield className="h-8 w-8" />}
            title="100% Seguro"
            description="Tus datos están protegidos con encriptación de nivel bancario."
          />
          <FeatureCard
            icon={<TrendingUp className="h-8 w-8" />}
            title="Ahorra Dinero"
            description="Identifica suscripciones inactivas y encuentra planes más económicos."
          />
          <FeatureCard
            icon={<Smartphone className="h-8 w-8" />}
            title="Multiplataforma"
            description="Accede desde cualquier dispositivo: móvil, tablet o escritorio."
          />
          <FeatureCard
            icon={<CheckCircle className="h-8 w-8" />}
            title="Fácil de Usar"
            description="Interfaz intuitiva que se aprende en segundos."
          />
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container mx-auto px-4 py-20">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-4">
          Comienza gratis hoy
        </h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12">
          Sin tarjeta de crédito requerida
        </p>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            title="Gratis"
            price="$0"
            features={[
              'Hasta 10 suscripciones',
              'Alertas por email',
              'Dashboard básico',
              'Soporte por email',
            ]}
            cta="Empezar Gratis"
            href="/register"
          />
          <PricingCard
            title="Premium"
            price="$4.99"
            period="/mes"
            features={[
              'Suscripciones ilimitadas',
              'Alertas push y email',
              'Análisis avanzados',
              'Soporte prioritario',
              'Exportar reportes',
            ]}
            cta="Comenzar Prueba"
            href="/register?plan=premium"
            highlighted
          />
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-200 dark:border-gray-800 mt-20">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-gray-600 dark:text-gray-400">
            <p>© 2026 SubsManager. Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { 
  icon: React.ReactNode; 
  title: string; 
  description: string; 
}) {
  return (
    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 hover:shadow-xl transition-shadow">
      <div className="bg-purple-100 dark:bg-purple-900/30 w-16 h-16 rounded-lg flex items-center justify-center mb-4 text-purple-600 dark:text-purple-400">
        {icon}
      </div>
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <p className="text-gray-600 dark:text-gray-300">{description}</p>
    </div>
  );
}

function PricingCard({ 
  title, 
  price, 
  period = '', 
  features, 
  cta, 
  href,
  highlighted = false 
}: {
  title: string;
  price: string;
  period?: string;
  features: string[];
  cta: string;
  href: string;
  highlighted?: boolean;
}) {
  return (
    <div className={`bg-white dark:bg-gray-800 p-8 rounded-xl shadow-lg border-2 ${
      highlighted 
        ? 'border-purple-600 dark:border-purple-500' 
        : 'border-gray-200 dark:border-gray-700'
    }`}>
      <h3 className="text-2xl font-bold mb-4">{title}</h3>
      <div className="mb-6">
        <span className="text-4xl font-bold">{price}</span>
        <span className="text-gray-600 dark:text-gray-400">{period}</span>
      </div>
      <ul className="space-y-3 mb-8">
        {features.map((feature, index) => (
          <li key={index} className="flex items-center gap-2">
            <CheckCircle className="h-5 w-5 text-green-500 flex-shrink-0" />
            <span>{feature}</span>
          </li>
        ))}
      </ul>
      <Link href={href} className="block">
        <Button className="w-full" variant={highlighted ? 'default' : 'outline'}>
          {cta}
        </Button>
      </Link>
    </div>
  );
}
