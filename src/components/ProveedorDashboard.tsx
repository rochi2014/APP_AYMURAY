import { Package, TrendingUp, Users, ShoppingBag, Truck, DollarSign, BarChart3, FileText } from 'lucide-react';

interface ProveedorDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function ProveedorDashboard({ onNavigate, onGoToPlaza }: ProveedorDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Panel de Proveedor 🛠️</h1>
              <p className="text-white/90 text-sm">Gestiona tus insumos agrícolas</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <Package className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Stats principales */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white shadow-lg">
            <DollarSign className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold mb-1">$4.5M</p>
            <p className="text-sm opacity-90">Ventas del mes</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-3 h-3" />
              <span>+23% vs mes anterior</span>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-lg">
            <Users className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold mb-1">89</p>
            <p className="text-sm opacity-90">Clientes activos</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-3 h-3" />
              <span>+12 este mes</span>
            </div>
          </div>
        </div>

        {/* Inventario crítico */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">⚠️ Inventario Bajo</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver todo</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">Fertilizante NPK 10-20-10</h3>
                <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">Crítico</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-red-500 h-2 rounded-full" style={{ width: '15%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">15%</span>
                  </div>
                  <p className="text-sm text-gray-600">45 bultos • Solicitar reposición</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-500">
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-gray-900">Semilla de Maíz Híbrido</h3>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full">Bajo</span>
              </div>
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '35%' }}></div>
                    </div>
                    <span className="text-sm font-semibold text-gray-700">35%</span>
                  </div>
                  <p className="text-sm text-gray-600">210 kg • Reabastecer pronto</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Productos más vendidos */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🏆 Productos Destacados</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            <div className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">💊</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Abono Orgánico Premium</h3>
                <p className="text-sm text-gray-600">234 unidades vendidas</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[var(--color-agricultural-green)]">$45,000</p>
                <p className="text-xs text-gray-500">x bulto</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center text-2xl">🌱</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Semilla Tomate Certificada</h3>
                <p className="text-sm text-gray-600">189 unidades vendidas</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[var(--color-agricultural-green)]">$12,500</p>
                <p className="text-xs text-gray-500">x sobre</p>
              </div>
            </div>
            <div className="p-4 flex items-center gap-4">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center text-2xl">🧪</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Fungicida Ecológico</h3>
                <p className="text-sm text-gray-600">156 unidades vendidas</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[var(--color-agricultural-green)]">$28,000</p>
                <p className="text-xs text-gray-500">x litro</p>
              </div>
            </div>
          </div>
        </div>

        {/* Pedidos pendientes */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Pedidos Pendientes (5)</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver todos</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-bold text-gray-900">Finca El Roble</h3>
                  <p className="text-sm text-gray-600">Pedido #1234</p>
                </div>
                <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full">Pendiente</span>
              </div>
              <div className="space-y-1 mb-3">
                <p className="text-sm text-gray-700">• Fertilizante NPK x3</p>
                <p className="text-sm text-gray-700">• Semilla maíz x10 kg</p>
              </div>
              <div className="flex items-center justify-between">
                <p className="text-lg font-bold text-gray-900">$185,000</p>
                <button className="bg-[var(--color-agricultural-green)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90">
                  Procesar
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Package className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Nuevo Producto</h3>
              <p className="text-xs text-gray-600">Agregar al catálogo</p>
            </button>
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <ShoppingBag className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Publicar ofertas</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Truck className="w-8 h-8 text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Entregas</h3>
              <p className="text-xs text-gray-600">Programar envíos</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <BarChart3 className="w-8 h-8 text-purple-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Reportes</h3>
              <p className="text-xs text-gray-600">Análisis de ventas</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
