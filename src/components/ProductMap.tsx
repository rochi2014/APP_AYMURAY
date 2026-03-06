import { X, MapPin, Navigation } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: string;
  nombre: string;
  productor: string;
  precio: number;
  ubicacion: string;
  lat: number;
  lng: number;
}

interface ProductMapProps {
  onClose: () => void;
}

export function ProductMap({ onClose }: ProductMapProps) {
  const products: Product[] = [
    { id: '1', nombre: 'Tomate Chonto', productor: 'Juan Rodríguez', precio: 3500, ubicacion: 'Zipaquirá', lat: 5.022, lng: -74.004 },
    { id: '2', nombre: 'Papa Criolla', productor: 'María González', precio: 2800, ubicacion: 'Chía', lat: 4.862, lng: -74.059 },
    { id: '3', nombre: 'Lechuga Batavia', productor: 'Carlos Méndez', precio: 2200, ubicacion: 'Cajicá', lat: 4.919, lng: -74.027 },
    { id: '4', nombre: 'Fresas', productor: 'Ana López', precio: 8500, ubicacion: 'Subachoque', lat: 4.932, lng: -74.179 },
  ];

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  return (
    <div className="fixed inset-0 bg-white z-50 flex flex-col">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-city-blue)] to-[var(--color-trust-teal)] text-white px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <MapPin className="w-6 h-6" />
          <div>
            <h2 className="text-lg font-bold">Productos Cercanos</h2>
            <p className="text-xs text-white/80">Encuentra productos cerca de ti</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="p-2 hover:bg-white/20 rounded-full transition-colors"
        >
          <X className="w-6 h-6" />
        </button>
      </div>

      {/* Map Container - Simulated */}
      <div className="flex-1 relative bg-gray-100">
        {/* Simulated Map Background */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciPjxkZWZzPjxwYXR0ZXJuIGlkPSJncmlkIiB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHBhdHRlcm5Vbml0cz0idXNlclNwYWNlT25Vc2UiPjxwYXRoIGQ9Ik0gNDAgMCBMIDAgMCAwIDQwIiBmaWxsPSJub25lIiBzdHJva2U9IiNlNWU3ZWIiIHN0cm9rZS13aWR0aD0iMSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>

        {/* Roads Simulation */}
        <svg className="absolute inset-0 w-full h-full">
          <line x1="10%" y1="30%" x2="90%" y2="30%" stroke="#9CA3AF" strokeWidth="3" />
          <line x1="30%" y1="10%" x2="30%" y2="90%" stroke="#9CA3AF" strokeWidth="3" />
          <line x1="70%" y1="10%" x2="70%" y2="90%" stroke="#9CA3AF" strokeWidth="3" />
          <line x1="10%" y1="60%" x2="90%" y2="60%" stroke="#9CA3AF" strokeWidth="3" />
        </svg>

        {/* Product Markers */}
        <div className="absolute top-[25%] left-[25%]">
          <button
            onClick={() => setSelectedProduct(products[0])}
            className="relative transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform"
          >
            <div className="bg-[var(--color-agricultural-green)] text-white p-3 rounded-full shadow-lg">
              <MapPin className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs font-semibold">
              {products[0].nombre}
            </div>
          </button>
        </div>

        <div className="absolute top-[40%] left-[65%]">
          <button
            onClick={() => setSelectedProduct(products[1])}
            className="relative transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform"
          >
            <div className="bg-[var(--color-agricultural-green)] text-white p-3 rounded-full shadow-lg">
              <MapPin className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs font-semibold">
              {products[1].nombre}
            </div>
          </button>
        </div>

        <div className="absolute top-[55%] left-[35%]">
          <button
            onClick={() => setSelectedProduct(products[2])}
            className="relative transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform"
          >
            <div className="bg-[var(--color-agricultural-green)] text-white p-3 rounded-full shadow-lg">
              <MapPin className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs font-semibold">
              {products[2].nombre}
            </div>
          </button>
        </div>

        <div className="absolute top-[70%] left-[75%]">
          <button
            onClick={() => setSelectedProduct(products[3])}
            className="relative transform -translate-x-1/2 -translate-y-full hover:scale-110 transition-transform"
          >
            <div className="bg-[var(--color-agricultural-green)] text-white p-3 rounded-full shadow-lg">
              <MapPin className="w-6 h-6 fill-current" />
            </div>
            <div className="absolute top-full mt-1 left-1/2 -translate-x-1/2 whitespace-nowrap bg-white px-2 py-1 rounded shadow-md text-xs font-semibold">
              {products[3].nombre}
            </div>
          </button>
        </div>

        {/* User Location */}
        <div className="absolute top-[50%] left-[50%] transform -translate-x-1/2 -translate-y-1/2">
          <div className="relative">
            <div className="absolute w-20 h-20 bg-blue-500/20 rounded-full animate-ping"></div>
            <div className="relative w-4 h-4 bg-blue-500 border-4 border-white rounded-full shadow-lg"></div>
          </div>
        </div>

        {/* Zoom Controls */}
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button className="bg-white p-3 rounded-lg shadow-md hover:bg-gray-50 transition-colors">
            <span className="text-xl font-bold text-gray-700">+</span>
          </button>
          <button className="bg-white p-3 rounded-lg shadow-md hover:bg-gray-50 transition-colors">
            <span className="text-xl font-bold text-gray-700">−</span>
          </button>
        </div>

        {/* My Location Button */}
        <button className="absolute bottom-20 right-4 bg-white p-3 rounded-full shadow-lg hover:bg-gray-50 transition-colors">
          <Navigation className="w-6 h-6 text-[var(--color-city-blue)]" />
        </button>
      </div>

      {/* Product Detail Card */}
      {selectedProduct && (
        <div className="absolute bottom-20 left-4 right-4 bg-white rounded-2xl shadow-2xl p-4 animate-slide-up">
          <div className="flex gap-4">
            <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-xl flex items-center justify-center text-white text-2xl font-bold">
              {selectedProduct.nombre[0]}
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-1">{selectedProduct.nombre}</h3>
              <p className="text-sm text-gray-600 mb-2">{selectedProduct.productor}</p>
              <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                <MapPin className="w-3 h-3" />
                <span>{selectedProduct.ubicacion}</span>
              </div>
              <div className="text-xl font-bold text-[var(--color-agricultural-green)]">
                ${selectedProduct.precio.toLocaleString()} / kg
              </div>
            </div>
            <button
              onClick={() => setSelectedProduct(null)}
              className="self-start p-1 hover:bg-gray-100 rounded-full transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
          <div className="flex gap-2 mt-4">
            <button className="flex-1 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold py-2.5 rounded-lg hover:shadow-md transition-all">
              Ver Detalles
            </button>
            <button className="flex-1 bg-blue-50 text-[var(--color-city-blue)] font-semibold py-2.5 rounded-lg hover:bg-blue-100 transition-all">
              Cómo Llegar
            </button>
          </div>
        </div>
      )}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 bg-white rounded-lg shadow-md p-3">
        <div className="flex items-center gap-2 text-xs">
          <div className="w-3 h-3 bg-[var(--color-agricultural-green)] rounded-full"></div>
          <span className="text-gray-700 font-semibold">Productos disponibles</span>
        </div>
        <div className="flex items-center gap-2 text-xs mt-1">
          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
          <span className="text-gray-700 font-semibold">Tu ubicación</span>
        </div>
      </div>
    </div>
  );
}