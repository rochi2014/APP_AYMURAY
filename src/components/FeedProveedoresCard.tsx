import { ShoppingBag, ChevronRight, MessageCircle } from 'lucide-react';

interface Producto {
  id: number;
  nombre: string;
  proveedor: string;
  precio: string;
  imagen: string;
  recomendado: boolean;
  cultivo?: string;
}

interface FeedProveedoresCardProps {
  productos: Producto[];
  onVerOferta: (id: number) => void;
  onContactar: (id: number) => void;
}

export function FeedProveedoresCard({ productos, onVerOferta, onContactar }: FeedProveedoresCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-bold text-gray-900 flex items-center gap-2">
          🛒 Proveedores e Insumos
        </h3>
        <button className="text-sm text-[var(--color-agricultural-green)] font-semibold flex items-center gap-1">
          Ver más
          <ChevronRight className="w-4 h-4" />
        </button>
      </div>
      
      <div className="flex gap-3 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
        {productos.map((producto) => (
          <div
            key={producto.id}
            className="flex-shrink-0 w-48 bg-gray-50 rounded-xl overflow-hidden border border-gray-100"
          >
            <div className="relative h-32">
              <img
                src={producto.imagen}
                alt={producto.nombre}
                className="w-full h-full object-cover"
              />
              {producto.recomendado && (
                <div className="absolute top-2 left-2 bg-[var(--color-harvest-orange)] text-white px-2 py-1 rounded-full text-xs font-semibold">
                  ⭐ Recomendado
                </div>
              )}
            </div>
            
            <div className="p-3">
              <h4 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-1">
                {producto.nombre}
              </h4>
              <p className="text-xs text-gray-600 mb-1">{producto.proveedor}</p>
              {producto.cultivo && (
                <p className="text-xs text-[var(--color-agricultural-green)] font-semibold mb-2">
                  Para {producto.cultivo}
                </p>
              )}
              
              <div className="flex items-center justify-between mb-2">
                <span className="text-lg font-bold text-[var(--color-agricultural-green)]">
                  {producto.precio}
                </span>
              </div>
              
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => onVerOferta(producto.id)}
                  className="bg-white border border-gray-200 text-gray-700 text-xs py-1.5 rounded-lg hover:bg-gray-50 font-medium"
                >
                  Ver
                </button>
                <button
                  onClick={() => onContactar(producto.id)}
                  className="bg-[var(--color-agricultural-green)] text-white text-xs py-1.5 rounded-lg hover:bg-[#3d6626] font-medium flex items-center justify-center gap-1"
                >
                  <MessageCircle className="w-3 h-3" />
                  Chat
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
