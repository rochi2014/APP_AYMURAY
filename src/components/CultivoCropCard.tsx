import { Calendar, MapPin, TrendingUp } from 'lucide-react';

interface CultivoCropCardProps {
  nombre: string;
  area: string;
  estado: 'siembra' | 'crecimiento' | 'cosecha' | 'finalizado';
  fechaSiembra: string;
  diasHastaCosecha?: number;
  imagen: string;
  progreso: number;
  onClick?: () => void;
}

export function CultivoCropCard({
  nombre,
  area,
  estado,
  fechaSiembra,
  diasHastaCosecha,
  imagen,
  progreso,
  onClick
}: CultivoCropCardProps) {
  const estadoConfig = {
    siembra: { label: 'Siembra', color: 'bg-blue-500', textColor: 'text-blue-700', bgLight: 'bg-blue-50' },
    crecimiento: { label: 'Crecimiento', color: 'bg-yellow-500', textColor: 'text-yellow-700', bgLight: 'bg-yellow-50' },
    cosecha: { label: 'Listo para Cosechar', color: 'bg-green-500', textColor: 'text-green-700', bgLight: 'bg-green-50' },
    finalizado: { label: 'Finalizado', color: 'bg-gray-400', textColor: 'text-gray-700', bgLight: 'bg-gray-50' },
  };

  const config = estadoConfig[estado];

  return (
    <div 
      className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
      onClick={onClick}
    >
      <div className="relative h-32">
        <img 
          src={imagen} 
          alt={nombre}
          className="w-full h-full object-cover"
        />
        <div className={`absolute top-3 right-3 ${config.bgLight} ${config.textColor} px-3 py-1 rounded-full text-xs font-semibold`}>
          {config.label}
        </div>
      </div>
      
      <div className="p-4">
        <h3 className="font-semibold text-lg text-gray-900 mb-2">{nombre}</h3>
        
        <div className="space-y-2 mb-3">
          <div className="flex items-center text-sm text-gray-600">
            <MapPin className="w-4 h-4 mr-2 text-gray-400" />
            <span>{area}</span>
          </div>
          <div className="flex items-center text-sm text-gray-600">
            <Calendar className="w-4 h-4 mr-2 text-gray-400" />
            <span>Siembra: {fechaSiembra}</span>
          </div>
          {diasHastaCosecha !== undefined && diasHastaCosecha > 0 && (
            <div className="flex items-center text-sm text-gray-600">
              <TrendingUp className="w-4 h-4 mr-2 text-gray-400" />
              <span>{diasHastaCosecha} días hasta cosecha</span>
            </div>
          )}
        </div>

        <div className="space-y-1.5">
          <div className="flex justify-between text-xs text-gray-500">
            <span>Progreso</span>
            <span>{progreso}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className={`${config.color} h-2 rounded-full transition-all`}
              style={{ width: `${progreso}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
