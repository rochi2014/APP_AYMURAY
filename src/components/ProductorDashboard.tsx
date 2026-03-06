import { Sprout, DollarSign, Package, TrendingUp, Plus, FileText, Users, Truck } from 'lucide-react';
import { StatCard } from './StatCard';
import { CultivoCropCard } from './CultivoCropCard';
import { AlertCard } from './AlertCard';
import { QuickActionButton } from './QuickActionButton';
import logoAymur from "figma:asset/5e2a1738c4353c542512f013a99c12f1b8c63c78.png";

interface ProductorDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function ProductorDashboard({ onNavigate, onGoToPlaza }: ProductorDashboardProps) {
  // Mock data - en producción vendría del backend
  const cultivos = [
    {
      id: 1,
      nombre: 'Tomate Chonto',
      area: '2.5 hectáreas',
      estado: 'crecimiento' as const,
      fechaSiembra: '15 Nov 2025',
      diasHastaCosecha: 45,
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 65
    },
    {
      id: 2,
      nombre: 'Papa Criolla',
      area: '1.8 hectáreas',
      estado: 'cosecha' as const,
      fechaSiembra: '20 Sep 2025',
      diasHastaCosecha: 0,
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 100
    },
    {
      id: 3,
      nombre: 'Zanahoria',
      area: '1.2 hectáreas',
      estado: 'siembra' as const,
      fechaSiembra: '10 Ene 2026',
      diasHastaCosecha: 90,
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 20
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header con logo */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-4">
            <div className="flex-1">
              <h1 className="text-2xl font-bold mb-1">Hola, Juan</h1>
              <p className="text-green-100 text-sm">Vereda El Rosal, Zipaquirá</p>
            </div>
            <img src={logoAymur} alt="AymurAI" className="w-16 h-16 object-contain" />
          </div>

          {/* Botón ir a Plaza */}
          <button
            onClick={onGoToPlaza}
            className="w-full bg-white/20 backdrop-blur-sm border-2 border-white/30 text-white font-semibold px-4 py-3 rounded-xl hover:bg-white/30 transition-colors flex items-center justify-center gap-2 mb-4"
          >
            🌱 Ir a Plaza Agrícola
          </button>

          {/* Stats principales */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Sprout className="w-5 h-5" />
                <span className="text-xs opacity-90">Cultivos Activos</span>
              </div>
              <p className="text-2xl font-bold">3</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3 border border-white/20">
              <div className="flex items-center gap-2 mb-2">
                <Package className="w-5 h-5" />
                <span className="text-xs opacity-90">Stock Total</span>
              </div>
              <p className="text-2xl font-bold">450 kg</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Resumen Financiero */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Resumen del Mes</h2>
          <div className="grid grid-cols-2 gap-3">
            <StatCard
              title="Ingresos"
              value="$2.8M"
              subtitle="Enero 2026"
              icon={DollarSign}
              color="green"
              trend={{ value: '+12%', isPositive: true }}
            />
            <StatCard
              title="Próxima Cosecha"
              value="45 días"
              subtitle="Tomate Chonto"
              icon={TrendingUp}
              color="yellow"
            />
          </div>
        </div>

        {/* Alertas destacadas */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Alertas Importantes</h2>
          <div className="space-y-3">
            <AlertCard
              tipo="success"
              titulo="¡Papa lista para cosechar!"
              mensaje="Tu cultivo de Papa Criolla alcanzó su madurez óptima. Recomendamos cosechar esta semana."
              accion={{ label: 'Ver detalles', onClick: () => onNavigate('cultivos') }}
            />
            <AlertCard
              tipo="warning"
              titulo="Sobreproducción prevista"
              mensaje="Se proyecta sobreproducción de Tomate. Crea una oferta especial para venta rápida."
              accion={{ label: 'Crear oferta', onClick: () => onNavigate('ofertas') }}
            />
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <QuickActionButton
              icon={Plus}
              label="Registrar Cultivo"
              onClick={() => onNavigate('registrar-cultivo')}
              color="green"
            />
            <QuickActionButton
              icon={Package}
              label="Ofertar Producto"
              onClick={() => onNavigate('ofertas')}
              color="yellow"
            />
            <QuickActionButton
              icon={FileText}
              label="Registrar Práctica"
              onClick={() => onNavigate('trazabilidad')}
              color="blue"
            />
            <QuickActionButton
              icon={Users}
              label="Gestionar Colaboradores"
              onClick={() => onNavigate('colaboradores')}
              color="orange"
            />
          </div>
        </div>

        {/* Cultivos activos */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-semibold text-gray-900">Mis Cultivos</h2>
            <button
              onClick={() => onNavigate('cultivos')}
              className="text-sm text-[var(--color-agricultural-green)] font-semibold"
            >
              Ver todos →
            </button>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cultivos.map((cultivo) => (
              <CultivoCropCard
                key={cultivo.id}
                {...cultivo}
                onClick={() => onNavigate('detalle-cultivo')}
              />
            ))}
          </div>
        </div>

        {/* Próximos envíos */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Próximos Envíos</h2>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex items-start gap-3">
              <div className="bg-[var(--color-city-blue)] rounded-lg p-2">
                <Truck className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Pedido #2451</h3>
                <p className="text-sm text-gray-600 mt-1">50 kg Papa Criolla → Bogotá</p>
                <p className="text-xs text-gray-400 mt-1">Envío programado: 26 Ene, 6:00 AM</p>
              </div>
              <span className="bg-yellow-100 text-yellow-700 text-xs font-semibold px-2 py-1 rounded-full">
                Pendiente
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}