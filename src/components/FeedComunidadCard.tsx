import { Heart, MessageCircle, Share2, MapPin } from 'lucide-react';
import { useState } from 'react';

interface ActividadComunidad {
  id: number;
  usuario: string;
  ubicacion: string;
  tiempo: string;
  accion: string;
  descripcion: string;
  imagen?: string;
  likes: number;
  comentarios: number;
}

interface FeedComunidadCardProps {
  actividad: ActividadComunidad;
}

export function FeedComunidadCard({ actividad }: FeedComunidadCardProps) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(actividad.likes);

  const handleLike = () => {
    if (liked) {
      setLikesCount(likesCount - 1);
    } else {
      setLikesCount(likesCount + 1);
    }
    setLiked(!liked);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 mb-4">
      {/* Header */}
      <div className="p-4 pb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white font-bold text-sm">
            {actividad.usuario.substring(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <h4 className="font-semibold text-gray-900">{actividad.usuario}</h4>
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <div className="flex items-center gap-1">
                <MapPin className="w-3 h-3" />
                <span>{actividad.ubicacion}</span>
              </div>
              <span>•</span>
              <span>{actividad.tiempo}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="px-4 pb-3">
        <p className="text-gray-900 mb-2">
          <span className="font-semibold">{actividad.accion}</span>
        </p>
        <p className="text-sm text-gray-600">{actividad.descripcion}</p>
      </div>

      {/* Imagen (si existe) */}
      {actividad.imagen && (
        <div className="w-full">
          <img
            src={actividad.imagen}
            alt="Actividad"
            className="w-full h-64 object-cover"
          />
        </div>
      )}

      {/* Stats y acciones */}
      <div className="px-4 py-3 border-t border-gray-100">
        <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
          <span>{likesCount} me gusta</span>
          <span>{actividad.comentarios} comentarios</span>
        </div>
        
        <div className="flex items-center gap-2 border-t border-gray-100 pt-3">
          <button
            onClick={handleLike}
            className={`flex-1 flex items-center justify-center gap-2 py-2 rounded-lg transition-colors ${
              liked 
                ? 'text-[var(--color-agricultural-green)] bg-green-50 font-semibold' 
                : 'text-gray-600 hover:bg-gray-50'
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
            <span className="text-sm font-medium">Me gusta</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <MessageCircle className="w-5 h-5" />
            <span className="text-sm font-medium">Comentar</span>
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 py-2 rounded-lg text-gray-600 hover:bg-gray-50 transition-colors">
            <Share2 className="w-5 h-5" />
            <span className="text-sm font-medium">Compartir</span>
          </button>
        </div>
      </div>
    </div>
  );
}
