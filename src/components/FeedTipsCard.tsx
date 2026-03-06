import { Play, BookOpen, Award, ChevronRight } from 'lucide-react';

interface Tip {
  id: number;
  tipo: 'video' | 'articulo' | 'historia';
  titulo: string;
  descripcion: string;
  imagen: string;
  duracion?: string;
  autor?: string;
}

interface FeedTipsCardProps {
  tips: Tip[];
  onVerContenido: (id: number) => void;
}

export function FeedTipsCard({ tips, onVerContenido }: FeedTipsCardProps) {
  const tipoConfig = {
    video: { icon: Play, label: 'Video', color: 'text-red-600', bg: 'bg-red-100' },
    articulo: { icon: BookOpen, label: 'Artículo', color: 'text-blue-600', bg: 'bg-blue-100' },
    historia: { icon: Award, label: 'Historia de Éxito', color: 'text-yellow-600', bg: 'bg-yellow-100' },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          📚 Tips y Buenas Prácticas
        </h3>
        <button className="text-sm text-[var(--color-agricultural-green)] font-semibold flex items-center gap-1">
          Ver más
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="space-y-3">
        {tips.map((tip) => {
          const config = tipoConfig[tip.tipo];
          const Icon = config.icon;
          
          return (
            <div
              key={tip.id}
              className="bg-gray-50 rounded-xl overflow-hidden border border-gray-100 cursor-pointer hover:shadow-md transition-shadow"
              onClick={() => onVerContenido(tip.id)}
            >
              <div className="flex gap-3">
                <div className="relative w-32 h-24 flex-shrink-0">
                  <img
                    src={tip.imagen}
                    alt={tip.titulo}
                    className="w-full h-full object-cover"
                  />
                  <div className={`absolute top-2 left-2 ${config.bg} ${config.color} p-1.5 rounded-lg`}>
                    <Icon className="w-4 h-4" />
                  </div>
                  {tip.duracion && (
                    <div className="absolute bottom-2 right-2 bg-black/70 text-white px-2 py-0.5 rounded text-xs font-semibold">
                      {tip.duracion}
                    </div>
                  )}
                </div>
                
                <div className="flex-1 p-3 pl-0">
                  <div className={`${config.color} text-xs font-semibold mb-1`}>
                    {config.label}
                  </div>
                  <h4 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">
                    {tip.titulo}
                  </h4>
                  <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                    {tip.descripcion}
                  </p>
                  {tip.autor && (
                    <p className="text-xs text-gray-500">Por {tip.autor}</p>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
