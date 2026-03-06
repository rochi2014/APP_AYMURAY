import { Clock, TrendingDown, Zap } from 'lucide-react';

interface OfertaEspecial {
  id: number;
  producto: string;
  descuento: string;
  precioAntes: string;
  precioAhora: string;
  imagen: string;
  tiempoRestante: string;
  vendedor: string;
  ubicacion: string;
}

interface FeedOfertasCardProps {
  ofertas: OfertaEspecial[];
  onVerOferta: (id: number) => void;
}

export function FeedOfertasCard({ ofertas, onVerOferta }: FeedOfertasCardProps) {
  return (
    <div className="bg-gradient-to-br from-[var(--color-harvest-orange)] to-[var(--color-harvest-yellow)] rounded-xl p-4 mb-4 text-white">
      <div className="flex items-center gap-2 mb-3">
        <Zap className="w-5 h-5 fill-current" />
        <h3 className="font-bold">⚡ Ofertas del Día y Sobreproducción</h3>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {ofertas.map((oferta) => (
          <div
            key={oferta.id}
            className="flex-shrink-0 w-64 bg-white rounded-xl overflow-hidden text-gray-900 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => onVerOferta(oferta.id)}
          >
            <div className="relative h-32">
              <img
                src={oferta.imagen}
                alt={oferta.producto}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-2 right-2 bg-red-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                -{oferta.descuento}
              </div>
              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded-lg text-xs font-semibold flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {oferta.tiempoRestante}
              </div>
            </div>
            
            <div className="p-3">
              <h4 className="font-bold text-gray-900 mb-1">{oferta.producto}</h4>
              <p className="text-xs text-gray-600 mb-2">{oferta.vendedor} • {oferta.ubicacion}</p>
              
              <div className="flex items-center gap-2 mb-3">
                <span className="text-sm text-gray-400 line-through">{oferta.precioAntes}</span>
                <span className="text-xl font-bold text-[var(--color-harvest-orange)]">
                  {oferta.precioAhora}
                </span>
              </div>
              
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onVerOferta(oferta.id);
                }}
                className="w-full bg-[var(--color-harvest-orange)] text-white font-semibold py-2 rounded-lg hover:bg-[#d67530] transition-colors flex items-center justify-center gap-2"
              >
                <TrendingDown className="w-4 h-4" />
                ¡Aprovechar Oferta!
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
