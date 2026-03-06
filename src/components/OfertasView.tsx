import { Plus, Package, TrendingUp, DollarSign } from 'lucide-react';
import { StatCard } from './StatCard';

interface OfertasViewProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

export function OfertasView({ onNavigate, onBack }: OfertasViewProps) {
  const ofertas = [
    {
      id: 1,
      producto: 'Papa Criolla',
      cantidad: '450 kg',
      precio: '$2,800/kg',
      estado: 'activa',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      vistas: 124,
      interesados: 8
    },
    {
      id: 2,
      producto: 'Tomate Chonto',
      cantidad: '200 kg',
      precio: '$3,500/kg',
      estado: 'activa',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      vistas: 89,
      interesados: 5
    },
    {
      id: 3,
      producto: 'Lechuga Batavia',
      cantidad: '150 kg',
      precio: '$4,200/kg',
      estado: 'especial',
      descuento: '15%',
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      vistas: 201,
      interesados: 15
    }
  ];

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-screen-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Volver
            </button>
            <h1 className="text-xl font-bold flex-1">Mis Ofertas</h1>
            <button
              onClick={() => onNavigate('crear-oferta')}
              className="bg-[var(--color-agricultural-green)] text-white rounded-lg px-4 py-2 font-semibold hover:bg-[#3d6626] transition-colors flex items-center gap-2"
            >
              <Plus className="w-5 h-5" />
              Nueva Oferta
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 py-6">
        {/* Resumen */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Resumen</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <StatCard
              title="Ofertas Activas"
              value="3"
              icon={Package}
              color="green"
            />
            <StatCard
              title="Total en Stock"
              value="800 kg"
              icon={TrendingUp}
              color="blue"
            />
            <StatCard
              title="Valor Estimado"
              value="$2.5M"
              icon={DollarSign}
              color="yellow"
            />
          </div>
        </div>

        {/* Lista de ofertas */}
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-3">Publicadas</h2>
          <div className="space-y-4">
            {ofertas.map((oferta) => (
              <div
                key={oferta.id}
                className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 hover:shadow-md transition-shadow cursor-pointer"
                onClick={() => onNavigate('detalle-oferta')}
              >
                <div className="flex">
                  <div className="w-32 h-32 flex-shrink-0">
                    <img
                      src={oferta.imagen}
                      alt={oferta.producto}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 p-4">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">
                          {oferta.producto}
                        </h3>
                        <p className="text-sm text-gray-600">
                          Disponible: {oferta.cantidad}
                        </p>
                      </div>
                      {oferta.estado === 'especial' && oferta.descuento && (
                        <span className="bg-[var(--color-harvest-orange)] text-white text-xs font-semibold px-3 py-1 rounded-full">
                          -{oferta.descuento} OFERTA
                        </span>
                      )}
                    </div>
                    
                    <div className="flex items-center justify-between mt-3">
                      <div>
                        <p className="text-2xl font-bold text-[var(--color-agricultural-green)]">
                          {oferta.precio}
                        </p>
                      </div>
                      <div className="text-right text-sm text-gray-500">
                        <p>{oferta.vistas} vistas</p>
                        <p className="text-[var(--color-city-blue)] font-semibold">
                          {oferta.interesados} interesados
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Ofertas sugeridas */}
        <div className="bg-gradient-to-br from-[var(--color-harvest-yellow)] to-[var(--color-harvest-orange)] rounded-xl p-6 text-white">
          <h3 className="font-bold text-lg mb-2">💡 Sugerencia de Oferta Especial</h3>
          <p className="text-sm opacity-90 mb-4">
            Tu cultivo de Tomate Chonto tendrá sobreproducción en 45 días. Crea una oferta especial ahora y asegura compradores.
          </p>
          <button
            onClick={() => onNavigate('crear-oferta')}
            className="bg-white text-[var(--color-harvest-orange)] font-semibold px-5 py-2.5 rounded-lg hover:bg-gray-50 transition-colors"
          >
            Crear Oferta Especial
          </button>
        </div>
      </div>
    </div>
  );
}
