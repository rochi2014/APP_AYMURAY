import { ChevronRight, Plus, Package } from 'lucide-react';

interface Cosecha {
  id: number;
  nombre: string;
  imagen: string;
  estado: 'siembra' | 'crecimiento' | 'cosecha';
  progreso: number;
}

interface FeedCosechasCardProps {
  cosechas: Cosecha[];
  onVerDetalle: (id: number) => void;
  onRegistrarPractica: (id: number) => void;
  onOfertar: (id: number) => void;
}

export function FeedCosechasCard({ cosechas, onVerDetalle, onRegistrarPractica, onOfertar }: FeedCosechasCardProps) {
  const estadoConfig = {
    siembra: { label: 'Siembra', color: 'bg-blue-500' },
    crecimiento: { label: 'Crecimiento', color: 'bg-yellow-500' },
    cosecha: { label: 'Listo', color: 'bg-green-500' },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          🌾 Mis Cosechas
        </h3>
        <button className="text-sm text-[var(--color-agricultural-green)] font-semibold flex items-center gap-1">
          Ver todas
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {cosechas.map((cosecha) => {
          const config = estadoConfig[cosecha.estado];
          
          return (
            <div
              key={cosecha.id}
              className="flex-shrink-0 w-64 bg-gray-50 rounded-xl overflow-hidden border border-gray-100"
            >
              <div className="relative h-32">
                <img
                  src={cosecha.imagen}
                  alt={cosecha.nombre}
                  className="w-full h-full object-cover"
                />
                <div className={`absolute top-2 right-2 ${config.color} text-white px-2 py-1 rounded-full text-xs font-semibold`}>
                  {config.label}
                </div>
              </div>
              
              <div className="p-3">
                <h4 className="font-semibold text-gray-900 mb-2">{cosecha.nombre}</h4>
                
                <div className="mb-3">
                  <div className="flex justify-between text-xs text-gray-500 mb-1">
                    <span>Progreso</span>
                    <span>{cosecha.progreso}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-1.5">
                    <div
                      className={`${config.color} h-1.5 rounded-full`}
                      style={{ width: `${cosecha.progreso}%` }}
                    />
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-1.5">
                  <button
                    onClick={() => onVerDetalle(cosecha.id)}
                    className="bg-white border border-gray-200 text-gray-700 text-xs py-1.5 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Ver
                  </button>
                  <button
                    onClick={() => onRegistrarPractica(cosecha.id)}
                    className="bg-white border border-gray-200 text-gray-700 text-xs py-1.5 rounded-lg hover:bg-gray-50 font-medium"
                  >
                    Práctica
                  </button>
                  <button
                    onClick={() => onOfertar(cosecha.id)}
                    className="bg-[var(--color-agricultural-green)] text-white text-xs py-1.5 rounded-lg hover:bg-[#3d6626] font-medium"
                  >
                    Ofertar
                  </button>
                </div>
              </div>
            </div>
          );
        })}
        
        {/* Botón agregar nueva cosecha */}
        <div className="flex-shrink-0 w-64 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-xl flex flex-col items-center justify-center p-6 text-white cursor-pointer hover:opacity-90 transition-opacity">
          <Plus className="w-10 h-10 mb-2" />
          <p className="font-semibold text-center">Registrar Nueva Cosecha</p>
        </div>
      </div>
    </div>
  );
}
