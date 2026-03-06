import { Lightbulb, Calendar, ChevronRight } from 'lucide-react';

interface FeedRecomendacionCardProps {
  titulo: string;
  descripcion: string;
  cultivo: string;
  tipo: 'tecnica' | 'alerta' | 'sugerencia';
  onVerMas: () => void;
  onAgendar?: () => void;
}

export function FeedRecomendacionCard({ 
  titulo, 
  descripcion, 
  cultivo, 
  tipo,
  onVerMas,
  onAgendar 
}: FeedRecomendacionCardProps) {
  const tipoConfig = {
    tecnica: { emoji: '🎓', bg: 'bg-blue-50', border: 'border-blue-200', text: 'text-blue-700' },
    alerta: { emoji: '⚠️', bg: 'bg-orange-50', border: 'border-orange-200', text: 'text-orange-700' },
    sugerencia: { emoji: '💡', bg: 'bg-green-50', border: 'border-green-200', text: 'text-green-700' },
  };

  const config = tipoConfig[tipo];

  return (
    <div className={`${config.bg} ${config.border} border rounded-xl p-4 mb-4`}>
      <div className="flex items-start gap-3 mb-3">
        <div className="text-2xl">{config.emoji}</div>
        <div className="flex-1">
          <div className="flex items-start justify-between mb-1">
            <h3 className="font-bold text-gray-900">{titulo}</h3>
          </div>
          <p className="text-sm text-gray-600 mb-2">{descripcion}</p>
          <div className="flex items-center gap-1 text-xs text-gray-500">
            <span className={`${config.text} font-semibold`}>Para: {cultivo}</span>
          </div>
        </div>
      </div>
      
      <div className="flex gap-2">
        <button
          onClick={onVerMas}
          className={`flex-1 ${config.text} bg-white border ${config.border} font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-1`}
        >
          Ver técnica
          <ChevronRight className="w-4 h-4" />
        </button>
        {onAgendar && (
          <button
            onClick={onAgendar}
            className="bg-white border border-gray-200 text-gray-700 font-semibold py-2 px-4 rounded-lg hover:bg-gray-50 transition-colors text-sm flex items-center gap-1"
          >
            <Calendar className="w-4 h-4" />
            Agendar
          </button>
        )}
      </div>
    </div>
  );
}
