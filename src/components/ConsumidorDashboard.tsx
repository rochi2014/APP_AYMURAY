import { ShoppingCart, MapPin, Clock, Star, TrendingUp, Heart, Package, Award } from 'lucide-react';

interface ConsumidorDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function ConsumidorDashboard({ onNavigate, onGoToPlaza }: ConsumidorDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">¡Hola Consumidor! 🛒</h1>
              <p className="text-white/90 text-sm">Productos frescos directo del campo</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <ShoppingCart className="w-6 h-6" />
            </button>
          </div>

          {/* Barra de búsqueda */}
          <div className="relative">
            <input
              type="text"
              placeholder="Buscar productos, productores..."
              className="w-full px-4 py-3 pl-12 rounded-xl bg-white/95 backdrop-blur-sm border-0 focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Stats rápidas */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <ShoppingCart className="w-6 h-6 text-[var(--color-agricultural-green)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">3</p>
            <p className="text-xs text-gray-600">En carrito</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Package className="w-6 h-6 text-[var(--color-harvest-orange)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">2</p>
            <p className="text-xs text-gray-600">En camino</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Heart className="w-6 h-6 text-red-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-600">Favoritos</p>
          </div>
        </div>

        {/* Categorías rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Categorías Populares</h2>
          <div className="grid grid-cols-4 gap-3">
            <button className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center text-2xl">🥬</div>
              <span className="text-xs font-semibold text-gray-700">Verduras</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center text-2xl">🍎</div>
              <span className="text-xs font-semibold text-gray-700">Frutas</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center text-2xl">🥚</div>
              <span className="text-xs font-semibold text-gray-700">Lácteos</span>
            </button>
            <button className="flex flex-col items-center gap-2 p-3 bg-white rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center text-2xl">🌾</div>
              <span className="text-xs font-semibold text-gray-700">Granos</span>
            </button>
          </div>
        </div>

        {/* Ofertas del día */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Ofertas del Día 🔥</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver todas</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-green-100 rounded-lg flex items-center justify-center text-3xl">🥬</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-gray-900">Lechuga Orgánica</h3>
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-30%</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Finca El Paraíso • 2.5 km</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">$2,500</span>
                      <span className="text-sm text-gray-400 line-through ml-2">$3,500</span>
                    </div>
                    <button className="bg-[var(--color-agricultural-green)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex gap-4">
                <div className="w-20 h-20 bg-red-100 rounded-lg flex items-center justify-center text-3xl">🍎</div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <h3 className="font-bold text-gray-900">Manzanas Rojas</h3>
                    <span className="bg-red-500 text-white text-xs font-bold px-2 py-1 rounded-full">-20%</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2">Huerta Los Andes • 4 km</p>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-lg font-bold text-gray-900">$4,000</span>
                      <span className="text-sm text-gray-400 line-through ml-2">$5,000</span>
                    </div>
                    <button className="bg-[var(--color-agricultural-green)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90">
                      Agregar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Productores cercanos */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Productores Cercanos 📍</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver mapa</button>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-lg">FP</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm truncate">Finca El Paraíso</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span>2.5 km</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-900">4.8</span>
                <span className="text-xs text-gray-500">(234)</span>
              </div>
              <p className="text-xs text-gray-600">Verduras orgánicas, frutas</p>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-orange-400 to-orange-600 rounded-full flex items-center justify-center text-white font-bold text-lg">HA</div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-bold text-gray-900 text-sm truncate">Huerta Los Andes</h3>
                  <div className="flex items-center gap-1 text-xs text-gray-600">
                    <MapPin className="w-3 h-3" />
                    <span>4 km</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1 mb-2">
                <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                <span className="text-sm font-semibold text-gray-900">4.9</span>
                <span className="text-xs text-gray-500">(156)</span>
              </div>
              <p className="text-xs text-gray-600">Frutas, verduras, huevos</p>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <TrendingUp className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Ver todas las ofertas</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Clock className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Mis Pedidos</h3>
              <p className="text-xs text-gray-600">Historial y seguimiento</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Heart className="w-8 h-8 text-red-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Favoritos</h3>
              <p className="text-xs text-gray-600">Productos guardados</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Award className="w-8 h-8 text-[var(--color-trust-teal)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Recompensas</h3>
              <p className="text-xs text-gray-600">Puntos y beneficios</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
