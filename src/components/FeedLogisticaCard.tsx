import { Truck, MapPin, Star, MessageCircle, Phone } from 'lucide-react';

interface Transportador {
  id: number;
  nombre: string;
  vehiculo: string;
  zona: string;
  calificacion: number;
  viajes: number;
  disponible: boolean;
  precio: string;
}

interface FeedLogisticaCardProps {
  transportadores: Transportador[];
  onContactar: (id: number) => void;
}

export function FeedLogisticaCard({ transportadores, onContactar }: FeedLogisticaCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          🚚 Logística y Transporte Disponible
        </h3>
      </div>
      
      <div className="space-y-3">
        {transportadores.map((transportador) => (
          <div
            key={transportador.id}
            className="bg-gray-50 rounded-xl p-3 border border-gray-200"
          >
            <div className="flex items-start gap-3">
              <div className="bg-[var(--color-city-blue)] rounded-lg p-2.5 flex-shrink-0">
                <Truck className="w-6 h-6 text-white" />
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-semibold text-gray-900">{transportador.nombre}</h4>
                    <p className="text-xs text-gray-600">{transportador.vehiculo}</p>
                  </div>
                  {transportador.disponible && (
                    <span className="bg-green-100 text-green-700 text-xs font-semibold px-2 py-1 rounded-full">
                      Disponible
                    </span>
                  )}
                </div>
                
                <div className="flex items-center gap-3 text-xs text-gray-600 mb-2">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" />
                    <span>{transportador.zona}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="font-semibold">{transportador.calificacion}</span>
                  </div>
                  <span>•</span>
                  <span>{transportador.viajes} viajes</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <span className="text-lg font-bold text-[var(--color-agricultural-green)]">
                    {transportador.precio}
                  </span>
                  <button
                    onClick={() => onContactar(transportador.id)}
                    className="ml-auto bg-[var(--color-city-blue)] text-white font-semibold py-1.5 px-4 rounded-lg hover:bg-[#1976d2] transition-colors text-sm flex items-center gap-1"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Contactar
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
