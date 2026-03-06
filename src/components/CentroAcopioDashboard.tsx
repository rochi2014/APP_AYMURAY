import { Warehouse, TrendingUp, Package, Thermometer, Scale, AlertTriangle, BarChart3, Users } from 'lucide-react';

interface CentroAcopioDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function CentroAcopioDashboard({ onNavigate, onGoToPlaza }: CentroAcopioDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Centro de Acopio 🏢</h1>
              <p className="text-white/90 text-sm">Gestiona inventario y distribución</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <Warehouse className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Capacidad del centro */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">Capacidad de Almacenamiento</h2>
            <span className="text-2xl font-bold text-[var(--color-agricultural-green)]">68%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
            <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] h-4 rounded-full" style={{ width: '68%' }}></div>
          </div>
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>34 toneladas ocupadas</span>
            <span>50 toneladas totales</span>
          </div>
        </div>

        {/* Stats del día */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Package className="w-6 h-6 text-[var(--color-agricultural-green)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">45</p>
            <p className="text-xs text-gray-600">Entregas hoy</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Users className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">23</p>
            <p className="text-xs text-gray-600">Productores</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <TrendingUp className="w-6 h-6 text-[var(--color-harvest-orange)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">$8.2M</p>
            <p className="text-xs text-gray-600">Hoy</p>
          </div>
        </div>

        {/* Alertas críticas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">⚠️ Alertas Críticas</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-red-500">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-6 h-6 text-red-500 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-900">Temperatura Crítica</h3>
                    <span className="bg-red-100 text-red-700 text-xs font-bold px-3 py-1 rounded-full">Urgente</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">Cámara frigorífica #2 - 12°C (debe estar a 4°C)</p>
                  <button className="text-sm text-red-600 font-semibold hover:underline">Ver detalles →</button>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-yellow-500">
              <div className="flex items-start gap-3">
                <Package className="w-6 h-6 text-yellow-500 flex-shrink-0 mt-1" />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-bold text-gray-900">Producto próximo a vencer</h3>
                    <span className="bg-yellow-100 text-yellow-700 text-xs font-bold px-3 py-1 rounded-full">Atención</span>
                  </div>
                  <p className="text-sm text-gray-700 mb-2">250 kg de lechuga - vence en 2 días</p>
                  <button className="text-sm text-yellow-600 font-semibold hover:underline">Gestionar →</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Inventario por categoría */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📦 Inventario Actual</h2>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y">
            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center text-2xl">🥬</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Verduras</h3>
                    <p className="text-sm text-gray-600">12 variedades</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">2.8 ton</p>
                  <p className="text-xs text-gray-500">56% capacidad</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-green-500 h-2 rounded-full" style={{ width: '56%' }}></div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-red-100 rounded-lg flex items-center justify-center text-2xl">🍎</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Frutas</h3>
                    <p className="text-sm text-gray-600">18 variedades</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">4.2 ton</p>
                  <p className="text-xs text-gray-500">84% capacidad</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '84%' }}></div>
              </div>
            </div>

            <div className="p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center text-2xl">🌾</div>
                  <div>
                    <h3 className="font-bold text-gray-900">Granos y Cereales</h3>
                    <p className="text-sm text-gray-600">8 variedades</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xl font-bold text-gray-900">5.6 ton</p>
                  <p className="text-xs text-gray-500">32% capacidad</p>
                </div>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '32%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Condiciones ambientales */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🌡️ Condiciones Ambientales</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Zona A</p>
                  <p className="text-2xl font-bold text-gray-900">18°C</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Húmedad:</span>
                <span className="font-semibold text-gray-900">65%</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <Thermometer className="w-6 h-6 text-red-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-600">Zona B (Frío)</p>
                  <p className="text-2xl font-bold text-gray-900">12°C</p>
                </div>
              </div>
              <div className="flex items-center justify-between text-xs">
                <span className="text-gray-600">Húmedad:</span>
                <span className="font-semibold text-gray-900">80%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Próximas recepciones */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">🚛 Recepciones Programadas</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver agenda</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Finca La Primavera</h3>
                  <p className="text-sm text-gray-600">500 kg de tomates</p>
                  <p className="text-xs text-gray-500 mt-1">Hoy • 10:00 AM</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">Confirmado</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-[var(--color-agricultural-green)] text-white py-2 rounded-lg text-sm font-semibold">
                  Preparar Recepción
                </button>
                <button className="px-4 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-semibold">
                  Ver
                </button>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Huerta Los Pinos</h3>
                  <p className="text-sm text-gray-600">300 kg de lechugas variadas</p>
                  <p className="text-xs text-gray-500 mt-1">Hoy • 2:30 PM</p>
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">Pendiente</span>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm font-semibold">
                  Confirmar
                </button>
                <button className="px-4 bg-gray-100 text-gray-700 py-2 rounded-lg text-sm font-semibold">
                  Ver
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
              <Scale className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Nueva Entrada</h3>
              <p className="text-xs text-gray-600">Registrar producto</p>
            </button>
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <Warehouse className="w-8 h-8 text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Ver mercado</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Package className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Despachos</h3>
              <p className="text-xs text-gray-600">Programar salidas</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <BarChart3 className="w-8 h-8 text-purple-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Reportes</h3>
              <p className="text-xs text-gray-600">Análisis y métricas</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
