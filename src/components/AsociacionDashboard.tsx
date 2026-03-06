import { Users, TrendingUp, FileText, DollarSign, Award, MessageSquare, CalendarDays, BarChart3 } from 'lucide-react';

interface AsociacionDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function AsociacionDashboard({ onNavigate, onGoToPlaza }: AsociacionDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Asociación de Productores 🤝</h1>
              <p className="text-white/90 text-sm">Unidos cultivamos el futuro</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <Users className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Stats de la asociación */}
        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-4 text-white shadow-lg">
            <Users className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold mb-1">156</p>
            <p className="text-sm opacity-90">Miembros activos</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-3 h-3" />
              <span>+8 este mes</span>
            </div>
          </div>
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl p-4 text-white shadow-lg">
            <DollarSign className="w-8 h-8 mb-2 opacity-80" />
            <p className="text-2xl font-bold mb-1">$45M</p>
            <p className="text-sm opacity-90">Ventas colectivas</p>
            <div className="flex items-center gap-1 mt-2 text-xs">
              <TrendingUp className="w-3 h-3" />
              <span>+15% vs mes anterior</span>
            </div>
          </div>
        </div>

        {/* Próximos eventos */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">📅 Próximos Eventos</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver calendario</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-[var(--color-harvest-orange)]">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-[var(--color-harvest-orange)]/10 rounded-xl flex flex-col items-center justify-center">
                  <p className="text-xs text-[var(--color-harvest-orange)] font-semibold">FEB</p>
                  <p className="text-xl font-bold text-[var(--color-harvest-orange)]">05</p>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Asamblea General Mensual</h3>
                  <p className="text-sm text-gray-600 mb-2">Sede de la Asociación • 9:00 AM</p>
                  <div className="flex items-center gap-2">
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2 py-1 rounded">Confirmaste</span>
                    <span className="text-xs text-gray-500">45 confirmados</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border-l-4 border-green-500">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 bg-green-50 rounded-xl flex flex-col items-center justify-center">
                  <p className="text-xs text-green-600 font-semibold">FEB</p>
                  <p className="text-xl font-bold text-green-600">12</p>
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Capacitación: Agricultura Sostenible</h3>
                  <p className="text-sm text-gray-600 mb-2">Modalidad virtual • 3:00 PM</p>
                  <button className="bg-[var(--color-agricultural-green)] text-white px-4 py-2 rounded-lg text-sm font-semibold hover:opacity-90">
                    Confirmar Asistencia
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Beneficios activos */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🎁 Beneficios Activos</h2>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-3 text-2xl">💰</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Descuento en Insumos</h3>
              <p className="text-xs text-gray-600 mb-2">Hasta 25% de descuento</p>
              <span className="text-lg font-bold text-[var(--color-agricultural-green)]">-25%</span>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-3 text-2xl">🚚</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Logística Compartida</h3>
              <p className="text-xs text-gray-600 mb-2">Reducción de costos</p>
              <span className="text-lg font-bold text-blue-600">-40%</span>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-3 text-2xl">📚</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Capacitaciones</h3>
              <p className="text-xs text-gray-600 mb-2">Gratis para miembros</p>
              <span className="text-lg font-bold text-purple-600">$0</span>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-3 text-2xl">💳</div>
              <h3 className="font-bold text-gray-900 text-sm mb-1">Créditos</h3>
              <p className="text-xs text-gray-600 mb-2">Tasas preferenciales</p>
              <span className="text-lg font-bold text-orange-600">0.8%</span>
            </div>
          </div>
        </div>

        {/* Proyectos colectivos */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🌱 Proyectos Colectivos</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Sistema de Riego Tecnificado</h3>
                  <p className="text-sm text-gray-600">45 hectáreas beneficiadas</p>
                </div>
                <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full">Activo</span>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Progreso</span>
                  <span className="font-semibold text-gray-900">75%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-[var(--color-agricultural-green)] h-2 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Inversión total:</span>
                <span className="font-bold text-gray-900">$120M</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Certificación Orgánica Grupal</h3>
                  <p className="text-sm text-gray-600">28 productores participando</p>
                </div>
                <span className="bg-blue-100 text-blue-700 text-xs font-bold px-3 py-1 rounded-full">En proceso</span>
              </div>
              <div className="mb-2">
                <div className="flex items-center justify-between text-sm mb-1">
                  <span className="text-gray-600">Progreso</span>
                  <span className="font-semibold text-gray-900">45%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-gray-600">Inversión total:</span>
                <span className="font-bold text-gray-900">$35M</span>
              </div>
            </div>
          </div>
        </div>

        {/* Anuncios importantes */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">📢 Anuncios</h2>
          <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-xl p-5 text-white shadow-lg mb-3">
            <div className="flex items-center gap-2 mb-3">
              <Award className="w-6 h-6" />
              <h3 className="font-bold text-lg">¡Nueva Alianza Comercial!</h3>
            </div>
            <p className="text-sm opacity-90 mb-3">
              Hemos cerrado un acuerdo con la cadena de supermercados "Orgánico Total" para la venta directa de nuestros productos.
            </p>
            <button className="bg-white/20 backdrop-blur-sm text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-white/30">
              Leer más
            </button>
          </div>
        </div>

        {/* Foro y comunicación */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">💬 Últimas Publicaciones</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver foro</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  JR
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">Juan Rodríguez</h3>
                  <p className="text-xs text-gray-500">Hace 2 horas</p>
                </div>
                <MessageSquare className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm text-gray-700 mb-2">
                ¿Alguien tiene experiencia con el control biológico de plagas en tomate? Necesito consejos.
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>👍 12 Me gusta</span>
                <span>💬 8 Respuestas</span>
              </div>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  MG
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">María González</h3>
                  <p className="text-xs text-gray-500">Hace 5 horas</p>
                </div>
                <MessageSquare className="w-5 h-5 text-gray-400" />
              </div>
              <p className="text-sm text-gray-700 mb-2">
                Excelente cosecha este mes 🎉 Gracias a los consejos del grupo sobre el manejo de suelos.
              </p>
              <div className="flex items-center gap-4 text-xs text-gray-500">
                <span>👍 28 Me gusta</span>
                <span>💬 15 Respuestas</span>
              </div>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <CalendarDays className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Eventos</h3>
              <p className="text-xs text-gray-600">Ver calendario</p>
            </button>
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <Users className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Mercado colectivo</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <FileText className="w-8 h-8 text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Documentos</h3>
              <p className="text-xs text-gray-600">Actas y archivos</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <BarChart3 className="w-8 h-8 text-purple-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Reportes</h3>
              <p className="text-xs text-gray-600">Estadísticas</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
