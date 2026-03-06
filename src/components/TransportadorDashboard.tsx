import { Truck, MapPin, Clock, CheckCircle, AlertCircle, Navigation, Package, DollarSign } from 'lucide-react';

interface TransportadorDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function TransportadorDashboard({ onNavigate, onGoToPlaza }: TransportadorDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Panel Transportador 🚚</h1>
              <p className="text-white/90 text-sm">Gestiona tus rutas y entregas</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <Navigation className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Stats del día */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Package className="w-6 h-6 text-[var(--color-harvest-orange)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">8</p>
            <p className="text-xs text-gray-600">Entregas hoy</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <CheckCircle className="w-6 h-6 text-green-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">5</p>
            <p className="text-xs text-gray-600">Completadas</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <DollarSign className="w-6 h-6 text-[var(--color-agricultural-green)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">$240K</p>
            <p className="text-xs text-gray-600">Hoy</p>
          </div>
        </div>

        {/* Ruta activa */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🚛 Ruta Activa</h2>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-5 text-white shadow-lg mb-3">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Ruta Centro - Norte</h3>
              <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                En curso
              </span>
            </div>
            <div className="grid grid-cols-3 gap-3 mb-4">
              <div>
                <p className="text-sm opacity-80 mb-1">Paradas</p>
                <p className="text-xl font-bold">3/8</p>
              </div>
              <div>
                <p className="text-sm opacity-80 mb-1">Distancia</p>
                <p className="text-xl font-bold">45 km</p>
              </div>
              <div>
                <p className="text-sm opacity-80 mb-1">Tiempo est.</p>
                <p className="text-xl font-bold">2.5h</p>
              </div>
            </div>
            <button className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-2">
              <Navigation className="w-5 h-5" />
              Ver en Mapa
            </button>
          </div>
        </div>

        {/* Próximas paradas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📍 Próximas Paradas</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-[var(--color-harvest-orange)]">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-[var(--color-harvest-orange)] text-white rounded-full flex items-center justify-center font-bold text-sm">4</div>
                    <h3 className="font-bold text-gray-900">Mercado La Perseverancia</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>Cra 25 #34-12, Bogotá</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>ETA: 15 minutos</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3 mb-3">
                <p className="text-sm text-gray-700 mb-1">📦 3 cajas de tomates</p>
                <p className="text-sm text-gray-700">📦 2 bultos de lechuga</p>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-[var(--color-agricultural-green)] text-white py-2 rounded-lg text-sm font-semibold">
                  Iniciar Navegación
                </button>
                <button className="px-4 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-semibold">
                  Contactar
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-gray-300">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-8 h-8 bg-gray-300 text-gray-700 rounded-full flex items-center justify-center font-bold text-sm">5</div>
                    <h3 className="font-bold text-gray-900">Supermercado Verde</h3>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                    <MapPin className="w-4 h-4" />
                    <span>Av. 68 #45-89, Bogotá</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Clock className="w-4 h-4" />
                    <span>ETA: 35 minutos</span>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-sm text-gray-700">📦 5 cajas de frutas mixtas</p>
              </div>
            </div>
          </div>
        </div>

        {/* Vehículos */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🚛 Mis Vehículos</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl flex items-center justify-center text-3xl">
                  🚚
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">Camión 3.5 Ton</h3>
                  <p className="text-sm text-gray-600">XYZ-123 • Activo</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">
                  En ruta
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Capacidad</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div className="bg-[var(--color-agricultural-green)] h-2 rounded-full" style={{ width: '70%' }}></div>
                  </div>
                  <p className="text-xs font-semibold text-gray-700">70%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Combustible</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                  </div>
                  <p className="text-xs font-semibold text-gray-700">45%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Km hoy</p>
                  <p className="text-lg font-bold text-gray-900">125</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-4 mb-3">
                <div className="w-16 h-16 bg-gradient-to-br from-green-100 to-green-200 rounded-xl flex items-center justify-center text-3xl">
                  🚙
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900">Camioneta 1 Ton</h3>
                  <p className="text-sm text-gray-600">ABC-456 • Disponible</p>
                </div>
                <span className="bg-gray-100 text-gray-700 text-xs font-bold px-3 py-1 rounded-full">
                  Disponible
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 text-center">
                <div>
                  <p className="text-xs text-gray-600 mb-1">Capacidad</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div className="bg-gray-300 h-2 rounded-full" style={{ width: '0%' }}></div>
                  </div>
                  <p className="text-xs font-semibold text-gray-700">0%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Combustible</p>
                  <div className="w-full bg-gray-200 rounded-full h-2 mb-1">
                    <div className="bg-blue-500 h-2 rounded-full" style={{ width: '80%' }}></div>
                  </div>
                  <p className="text-xs font-semibold text-gray-700">80%</p>
                </div>
                <div>
                  <p className="text-xs text-gray-600 mb-1">Km hoy</p>
                  <p className="text-lg font-bold text-gray-900">0</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Package className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Nuevos Pedidos</h3>
              <p className="text-xs text-gray-600">Ver solicitudes</p>
            </button>
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <Truck className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Ofrecer servicios</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Navigation className="w-8 h-8 text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Historial</h3>
              <p className="text-xs text-gray-600">Rutas completadas</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <DollarSign className="w-8 h-8 text-green-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Pagos</h3>
              <p className="text-xs text-gray-600">Ver ingresos</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
