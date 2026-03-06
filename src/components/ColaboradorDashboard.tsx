import { Briefcase, Calendar, Clock, MapPin, Star, TrendingUp, Users, Award } from 'lucide-react';

interface ColaboradorDashboardProps {
  onNavigate: (view: string) => void;
  onGoToPlaza: () => void;
}

export function ColaboradorDashboard({ onNavigate, onGoToPlaza }: ColaboradorDashboardProps) {
  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] px-4 pt-6 pb-8">
        <div className="max-w-screen-lg mx-auto">
          <div className="flex items-center justify-between mb-2">
            <div>
              <h1 className="text-2xl font-bold text-white mb-1">Panel Colaborador 👷</h1>
              <p className="text-white/90 text-sm">Encuentra oportunidades de trabajo</p>
            </div>
            <button className="bg-white/20 backdrop-blur-sm p-3 rounded-xl text-white hover:bg-white/30 transition-all">
              <Briefcase className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Stats del trabajador */}
        <div className="grid grid-cols-3 gap-3 mb-6">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Briefcase className="w-6 h-6 text-[var(--color-agricultural-green)] mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">12</p>
            <p className="text-xs text-gray-600">Trabajos mes</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <Star className="w-6 h-6 text-yellow-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">4.9</p>
            <p className="text-xs text-gray-600">Calificación</p>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <TrendingUp className="w-6 h-6 text-blue-500 mx-auto mb-2" />
            <p className="text-2xl font-bold text-gray-900">$850K</p>
            <p className="text-xs text-gray-600">Este mes</p>
          </div>
        </div>

        {/* Trabajo actual */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🌾 Trabajo Actual</h2>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl p-5 text-white shadow-lg">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-lg">Cosecha de Café</h3>
              <span className="bg-white/20 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-semibold">
                En curso
              </span>
            </div>
            <div className="flex items-center gap-2 mb-2">
              <MapPin className="w-4 h-4" />
              <p className="text-sm">Finca La Esperanza • Vereda El Carmen</p>
            </div>
            <div className="flex items-center gap-2 mb-4">
              <Clock className="w-4 h-4" />
              <p className="text-sm">Día 3 de 5 • Termina viernes</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-3 mb-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm">Progreso</span>
                <span className="text-sm font-bold">60%</span>
              </div>
              <div className="w-full bg-white/20 rounded-full h-2">
                <div className="bg-white h-2 rounded-full" style={{ width: '60%' }}></div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <button className="bg-white text-green-600 font-bold py-3 rounded-lg hover:bg-green-50 transition-all">
                Ver Detalles
              </button>
              <button className="bg-white/20 backdrop-blur-sm text-white font-bold py-3 rounded-lg hover:bg-white/30 transition-all">
                Registrar Avance
              </button>
            </div>
          </div>
        </div>

        {/* Ofertas disponibles */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-bold text-gray-900">💼 Ofertas Disponibles</h2>
            <button className="text-sm text-[var(--color-agricultural-green)] font-semibold">Ver todas</button>
          </div>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Siembra de Tomate</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>Finca Los Naranjos • 8 km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>2-4 febrero • 3 días</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-[var(--color-agricultural-green)]">$120K</p>
                  <p className="text-xs text-gray-500">por día</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-600">Se requiere</p>
                  <p className="text-sm font-semibold text-gray-900">5 trabajadores</p>
                </div>
                <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-600">Experiencia</p>
                  <p className="text-sm font-semibold text-gray-900">Básica</p>
                </div>
              </div>
              <button className="w-full bg-[var(--color-agricultural-green)] text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-all">
                Postularme
              </button>
            </div>

            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 mb-1">Aplicación de Riego</h3>
                  <div className="flex items-center gap-2 text-sm text-gray-600 mb-1">
                    <MapPin className="w-4 h-4" />
                    <span>Hacienda El Bosque • 12 km</span>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Calendar className="w-4 h-4" />
                    <span>5-7 febrero • 3 días</span>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-lg font-bold text-[var(--color-agricultural-green)]">$100K</p>
                  <p className="text-xs text-gray-500">por día</p>
                </div>
              </div>
              <div className="flex items-center gap-2 mb-3">
                <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-600">Se requiere</p>
                  <p className="text-sm font-semibold text-gray-900">3 trabajadores</p>
                </div>
                <div className="flex-1 bg-gray-100 rounded-lg px-3 py-2">
                  <p className="text-xs text-gray-600">Experiencia</p>
                  <p className="text-sm font-semibold text-gray-900">Intermedia</p>
                </div>
              </div>
              <button className="w-full bg-[var(--color-agricultural-green)] text-white font-semibold py-3 rounded-lg hover:opacity-90 transition-all">
                Postularme
              </button>
            </div>
          </div>
        </div>

        {/* Habilidades certificadas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">🏆 Mis Habilidades</h2>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
            <div className="flex flex-wrap gap-2">
              <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                ✓ Cosecha de Café
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                ✓ Siembra
              </span>
              <span className="bg-green-100 text-green-700 px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                ✓ Poda
              </span>
              <span className="bg-blue-100 text-blue-700 px-3 py-2 rounded-lg text-sm font-semibold flex items-center gap-2">
                ⭐ Riego Tecnificado
              </span>
              <span className="bg-gray-100 text-gray-600 px-3 py-2 rounded-lg text-sm font-semibold">
                + Agregar habilidad
              </span>
            </div>
          </div>
        </div>

        {/* Reseñas recientes */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">⭐ Reseñas Recientes</h2>
          <div className="space-y-3">
            <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-bold">
                  FE
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm">Finca La Esperanza</h3>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                </div>
                <span className="text-xs text-gray-500">Hace 2 días</span>
              </div>
              <p className="text-sm text-gray-700">"Excelente trabajador, muy puntual y dedicado. Recomendado 100%"</p>
            </div>
          </div>
        </div>

        {/* Acciones rápidas */}
        <div className="mb-6">
          <h2 className="text-lg font-bold text-gray-900 mb-4">Acciones Rápidas</h2>
          <div className="grid grid-cols-2 gap-3">
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Calendar className="w-8 h-8 text-[var(--color-harvest-orange)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Mi Calendario</h3>
              <p className="text-xs text-gray-600">Ver agenda</p>
            </button>
            <button 
              onClick={onGoToPlaza}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all"
            >
              <Briefcase className="w-8 h-8 text-[var(--color-agricultural-green)] mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Plaza Agrícola</h3>
              <p className="text-xs text-gray-600">Buscar ofertas</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Users className="w-8 h-8 text-blue-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Historial</h3>
              <p className="text-xs text-gray-600">Trabajos previos</p>
            </button>
            <button className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all">
              <Award className="w-8 h-8 text-purple-500 mb-2" />
              <h3 className="font-bold text-gray-900 text-sm mb-1">Certificaciones</h3>
              <p className="text-xs text-gray-600">Mis logros</p>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
