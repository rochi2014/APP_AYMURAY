import { Plus, Filter, Search } from 'lucide-react';
import { CultivoCropCard } from './CultivoCropCard';
import { useState } from 'react';

interface CultivosViewProps {
  onNavigate: (view: string) => void;
  onBack: () => void;
}

export function CultivosView({ onNavigate, onBack }: CultivosViewProps) {
  const [filtroEstado, setFiltroEstado] = useState<string>('todos');
  const [busqueda, setBusqueda] = useState('');

  const cultivos = [
    {
      id: 1,
      nombre: 'Tomate Chonto',
      area: '2.5 hectáreas - Lote A',
      estado: 'crecimiento' as const,
      fechaSiembra: '15 Nov 2025',
      diasHastaCosecha: 45,
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 65
    },
    {
      id: 2,
      nombre: 'Papa Criolla',
      area: '1.8 hectáreas - Lote B',
      estado: 'cosecha' as const,
      fechaSiembra: '20 Sep 2025',
      diasHastaCosecha: 0,
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 100
    },
    {
      id: 3,
      nombre: 'Zanahoria',
      area: '1.2 hectáreas - Lote C',
      estado: 'siembra' as const,
      fechaSiembra: '10 Ene 2026',
      diasHastaCosecha: 90,
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 20
    },
    {
      id: 4,
      nombre: 'Cebolla Cabezona',
      area: '3.0 hectáreas - Lote D',
      estado: 'crecimiento' as const,
      fechaSiembra: '5 Dic 2025',
      diasHastaCosecha: 60,
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 50
    },
    {
      id: 5,
      nombre: 'Lechuga Batavia',
      area: '0.8 hectáreas - Lote E',
      estado: 'cosecha' as const,
      fechaSiembra: '10 Dic 2025',
      diasHastaCosecha: 0,
      imagen: 'https://images.unsplash.com/photo-1748342319942-223b99937d4e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 100
    },
    {
      id: 6,
      nombre: 'Tomate Cherry',
      area: '1.0 hectáreas - Invernadero 1',
      estado: 'finalizado' as const,
      fechaSiembra: '1 Ago 2025',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
      progreso: 100
    }
  ];

  const cultivosFiltrados = cultivos.filter(cultivo => {
    const matchEstado = filtroEstado === 'todos' || cultivo.estado === filtroEstado;
    const matchBusqueda = cultivo.nombre.toLowerCase().includes(busqueda.toLowerCase());
    return matchEstado && matchBusqueda;
  });

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-screen-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3 mb-4">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Volver
            </button>
            <h1 className="text-xl font-bold flex-1">Mis Cultivos</h1>
            <button
              onClick={() => onNavigate('registrar-cultivo')}
              className="bg-[var(--color-agricultural-green)] text-white rounded-lg p-2 hover:bg-[#3d6626] transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Barra de búsqueda */}
          <div className="relative mb-3">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Buscar cultivo..."
              value={busqueda}
              onChange={(e) => setBusqueda(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-[var(--color-agricultural-green)] focus:border-transparent"
            />
          </div>

          {/* Filtros de estado */}
          <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
            {[
              { id: 'todos', label: 'Todos' },
              { id: 'siembra', label: 'Siembra' },
              { id: 'crecimiento', label: 'Crecimiento' },
              { id: 'cosecha', label: 'Cosecha' },
              { id: 'finalizado', label: 'Finalizados' }
            ].map((filtro) => (
              <button
                key={filtro.id}
                onClick={() => setFiltroEstado(filtro.id)}
                className={`px-4 py-2 rounded-full text-sm font-semibold whitespace-nowrap transition-colors ${
                  filtroEstado === filtro.id
                    ? 'bg-[var(--color-agricultural-green)] text-white'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {filtro.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Lista de cultivos */}
      <div className="max-w-screen-lg mx-auto px-4 py-6">
        <div className="mb-4 flex items-center justify-between">
          <p className="text-sm text-gray-600">
            {cultivosFiltrados.length} cultivo{cultivosFiltrados.length !== 1 ? 's' : ''} encontrado{cultivosFiltrados.length !== 1 ? 's' : ''}
          </p>
        </div>

        {cultivosFiltrados.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {cultivosFiltrados.map((cultivo) => (
              <CultivoCropCard
                key={cultivo.id}
                {...cultivo}
                onClick={() => onNavigate('detalle-cultivo')}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-3">
              <Filter className="w-12 h-12 mx-auto" />
            </div>
            <p className="text-gray-600">No se encontraron cultivos</p>
            <p className="text-sm text-gray-400 mt-1">Intenta ajustar los filtros</p>
          </div>
        )}
      </div>
    </div>
  );
}
