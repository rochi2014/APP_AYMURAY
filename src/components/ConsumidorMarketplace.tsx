import { Search, ShoppingCart, MapPin, Filter, Star } from 'lucide-react';
import { useState } from 'react';

interface Product {
  id: string;
  nombre: string;
  productor: string;
  precio: number;
  unidad: string;
  imagen: string;
  ubicacion: string;
  distancia: string;
  rating: number;
  categoria: string;
  stock: number;
}

interface CartItem extends Product {
  quantity: number;
}

interface ConsumidorMarketplaceProps {
  onShowCart: (items: CartItem[]) => void;
  onShowMap: () => void;
}

export function ConsumidorMarketplace({ onShowCart, onShowMap }: ConsumidorMarketplaceProps) {
  const [selectedCategory, setSelectedCategory] = useState('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);

  const categories = [
    { id: 'todos', name: 'Todos', emoji: '🌾' },
    { id: 'verduras', name: 'Verduras', emoji: '🥬' },
    { id: 'frutas', name: 'Frutas', emoji: '🍎' },
    { id: 'tuberculos', name: 'Tubérculos', emoji: '🥔' },
    { id: 'granos', name: 'Granos', emoji: '🌽' },
    { id: 'lacteos', name: 'Lácteos', emoji: '🥛' },
  ];

  const [products] = useState<Product[]>([
    {
      id: '1',
      nombre: 'Tomate Chonto Orgánico',
      productor: 'Juan Rodríguez',
      precio: 3500,
      unidad: 'kg',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?w=400',
      ubicacion: 'Zipaquirá',
      distancia: '2.3 km',
      rating: 4.8,
      categoria: 'verduras',
      stock: 150,
    },
    {
      id: '2',
      nombre: 'Papa Criolla Premium',
      productor: 'María González',
      precio: 2800,
      unidad: 'kg',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?w=400',
      ubicacion: 'Chía',
      distancia: '5.1 km',
      rating: 4.9,
      categoria: 'tuberculos',
      stock: 200,
    },
    {
      id: '3',
      nombre: 'Lechuga Batavia Fresca',
      productor: 'Carlos Méndez',
      precio: 2200,
      unidad: 'unidad',
      imagen: 'https://images.unsplash.com/photo-1622206151226-18ca2c9ab4a1?w=400',
      ubicacion: 'Cajicá',
      distancia: '3.7 km',
      rating: 4.7,
      categoria: 'verduras',
      stock: 80,
    },
    {
      id: '4',
      nombre: 'Fresas Orgánicas',
      productor: 'Ana López',
      precio: 8500,
      unidad: 'kg',
      imagen: 'https://images.unsplash.com/photo-1518635017498-87f514b751ba?w=400',
      ubicacion: 'Subachoque',
      distancia: '8.2 km',
      rating: 5.0,
      categoria: 'frutas',
      stock: 45,
    },
    {
      id: '5',
      nombre: 'Zanahoria Fresca',
      productor: 'Pedro Sánchez',
      precio: 2500,
      unidad: 'kg',
      imagen: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400',
      ubicacion: 'Tabio',
      distancia: '6.5 km',
      rating: 4.6,
      categoria: 'verduras',
      stock: 120,
    },
    {
      id: '6',
      nombre: 'Leche Fresca de Vaca',
      productor: 'Lácteos El Rancho',
      precio: 3200,
      unidad: 'litro',
      imagen: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=400',
      ubicacion: 'Tenjo',
      distancia: '7.8 km',
      rating: 4.8,
      categoria: 'lacteos',
      stock: 60,
    },
  ]);

  const filteredProducts = products.filter(p => {
    const matchesCategory = selectedCategory === 'todos' || p.categoria === selectedCategory;
    const matchesSearch = p.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         p.productor.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const addToCart = (product: Product) => {
    const existingItem = cartItems.find(item => item.id === product.id);
    
    if (existingItem) {
      setCartItems(cartItems.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      ));
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }

    // Mostrar feedback visual
    const button = document.getElementById(`add-btn-${product.id}`);
    if (button) {
      button.textContent = '✓ Agregado';
      setTimeout(() => {
        button.textContent = 'Agregar';
      }, 1000);
    }
  };

  const cartTotal = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-city-blue)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8 sticky top-0 z-40">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-bold mb-1">Plaza de Mercado</h1>
            <p className="text-white/80 text-sm">Productos frescos del campo</p>
          </div>
          <button
            onClick={() => onShowCart(cartItems)}
            className="relative bg-white text-[var(--color-city-blue)] p-3 rounded-full hover:shadow-lg transition-all"
          >
            <ShoppingCart className="w-6 h-6" />
            {cartTotal > 0 && (
              <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {cartTotal}
              </div>
            )}
          </button>
        </div>

        {/* Búsqueda */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Buscar productos..."
            className="w-full pl-10 pr-4 py-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 text-gray-900"
          />
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4">
        {/* Categorías */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 -mt-4 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                selectedCategory === cat.id
                  ? 'bg-[var(--color-city-blue)] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200'
              }`}
            >
              <span className="mr-1">{cat.emoji}</span>
              {cat.name}
            </button>
          ))}
        </div>

        {/* Botones de acciones rápidas */}
        <div className="grid grid-cols-2 gap-3 mb-4">
          <button
            onClick={onShowMap}
            className="bg-white border-2 border-[var(--color-city-blue)] text-[var(--color-city-blue)] font-semibold py-3 rounded-xl hover:bg-blue-50 transition-all flex items-center justify-center gap-2"
          >
            <MapPin className="w-5 h-5" />
            Ver en Mapa
          </button>
          <button className="bg-white border-2 border-gray-300 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-all flex items-center justify-center gap-2">
            <Filter className="w-5 h-5" />
            Filtros
          </button>
        </div>

        {/* Grid de productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
          {filteredProducts.map((product) => (
            <div key={product.id} className="bg-white rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
              <img
                src={product.imagen}
                alt={product.nombre}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-gray-900 mb-1">{product.nombre}</h3>
                    <p className="text-sm text-gray-600 flex items-center gap-1">
                      <User className="w-3 h-3" />
                      {product.productor}
                    </p>
                  </div>
                  <div className="flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-full">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span className="text-xs font-bold text-yellow-700">{product.rating}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 text-xs text-gray-500 mb-3">
                  <MapPin className="w-3 h-3" />
                  <span>{product.ubicacion} • {product.distancia}</span>
                </div>

                <div className="flex items-center justify-between mb-3">
                  <div>
                    <div className="text-2xl font-bold text-[var(--color-agricultural-green)]">
                      ${product.precio.toLocaleString()}
                    </div>
                    <div className="text-xs text-gray-500">por {product.unidad}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-xs text-gray-500">Stock</div>
                    <div className="text-sm font-semibold text-gray-700">{product.stock} {product.unidad}s</div>
                  </div>
                </div>

                <button
                  id={`add-btn-${product.id}`}
                  onClick={() => addToCart(product)}
                  className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold py-2.5 rounded-lg hover:shadow-md transition-all"
                >
                  Agregar
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400 text-lg">No se encontraron productos</p>
            <p className="text-gray-500 text-sm mt-2">Intenta con otra búsqueda</p>
          </div>
        )}
      </div>
    </div>
  );
}

function User({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
    </svg>
  );
}
