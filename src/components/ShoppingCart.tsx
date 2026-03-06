import { X, Minus, Plus, Trash2, ShoppingBag, MapPin } from 'lucide-react';
import { useState } from 'react';

interface CartItem {
  id: string;
  nombre: string;
  productor: string;
  precio: number;
  unidad: string;
  imagen: string;
  ubicacion: string;
  quantity: number;
}

interface ShoppingCartProps {
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (id: string, quantity: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export function ShoppingCart({ items, onClose, onUpdateQuantity, onRemoveItem, onCheckout }: ShoppingCartProps) {
  const [deliveryMethod, setDeliveryMethod] = useState<'pickup' | 'delivery'>('delivery');

  const subtotal = items.reduce((sum, item) => sum + (item.precio * item.quantity), 0);
  const deliveryFee = deliveryMethod === 'delivery' ? 5000 : 0;
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    if (items.length === 0) {
      alert('El carrito está vacío');
      return;
    }

    alert(`¡Pedido confirmado!\n\nSubtotal: $${subtotal.toLocaleString()}\nEnvío: $${deliveryFee.toLocaleString()}\nTotal: $${total.toLocaleString()}\n\nEl productor confirmará tu pedido pronto.`);
    onCheckout();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-end sm:items-center justify-center z-50">
      <div className="bg-white rounded-t-3xl sm:rounded-2xl shadow-2xl w-full sm:max-w-2xl max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-6 h-6 text-[var(--color-city-blue)]" />
            <div>
              <h2 className="text-xl font-bold text-gray-900">Carrito de Compras</h2>
              <p className="text-sm text-gray-600">{items.length} productos</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Contenido */}
        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">Tu carrito está vacío</p>
              <p className="text-gray-500 text-sm mt-2">Agrega productos del marketplace</p>
            </div>
          ) : (
            <>
              {/* Items */}
              <div className="space-y-4 mb-6">
                {items.map((item) => (
                  <div key={item.id} className="bg-white border border-gray-200 rounded-xl p-3 flex gap-3">
                    <img
                      src={item.imagen}
                      alt={item.nombre}
                      className="w-20 h-20 object-cover rounded-lg"
                    />
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{item.nombre}</h3>
                      <p className="text-xs text-gray-600 mb-1">{item.productor}</p>
                      <div className="flex items-center gap-1 text-xs text-gray-500 mb-2">
                        <MapPin className="w-3 h-3" />
                        <span>{item.ubicacion}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="text-lg font-bold text-[var(--color-agricultural-green)]">
                          ${(item.precio * item.quantity).toLocaleString()}
                        </div>
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => onUpdateQuantity(item.id, Math.max(1, item.quantity - 1))}
                            className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="w-4 h-4 text-gray-600" />
                          </button>
                          <span className="w-8 text-center font-semibold">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 bg-gray-100 rounded-full flex items-center justify-center hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-4 h-4 text-gray-600" />
                          </button>
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="w-7 h-7 bg-red-50 rounded-full flex items-center justify-center hover:bg-red-100 transition-colors ml-2"
                          >
                            <Trash2 className="w-4 h-4 text-red-500" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Método de entrega */}
              <div className="bg-gray-50 rounded-xl p-4 mb-4">
                <h3 className="font-bold text-gray-900 mb-3">Método de entrega</h3>
                <div className="space-y-2">
                  <button
                    onClick={() => setDeliveryMethod('delivery')}
                    className={`w-full p-3 rounded-lg border-2 transition-all ${
                      deliveryMethod === 'delivery'
                        ? 'border-[var(--color-city-blue)] bg-blue-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="font-semibold text-gray-900">Entrega a domicilio</div>
                        <div className="text-sm text-gray-600">Recibe en 1-2 días</div>
                      </div>
                      <div className="font-bold text-gray-900">$5,000</div>
                    </div>
                  </button>
                  <button
                    onClick={() => setDeliveryMethod('pickup')}
                    className={`w-full p-3 rounded-lg border-2 transition-all ${
                      deliveryMethod === 'pickup'
                        ? 'border-[var(--color-city-blue)] bg-blue-50'
                        : 'border-gray-200 bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="text-left">
                        <div className="font-semibold text-gray-900">Recoger en finca</div>
                        <div className="text-sm text-gray-600">Coordina con el productor</div>
                      </div>
                      <div className="font-bold text-green-600">Gratis</div>
                    </div>
                  </button>
                </div>
              </div>

              {/* Resumen */}
              <div className="bg-gray-50 rounded-xl p-4">
                <h3 className="font-bold text-gray-900 mb-3">Resumen del pedido</h3>
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-semibold text-gray-900">${subtotal.toLocaleString()}</span>
                  </div>
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-600">Envío</span>
                    <span className="font-semibold text-gray-900">
                      {deliveryFee === 0 ? 'Gratis' : `$${deliveryFee.toLocaleString()}`}
                    </span>
                  </div>
                  <div className="border-t border-gray-200 pt-2 mt-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-gray-900">Total</span>
                      <span className="text-2xl font-bold text-[var(--color-agricultural-green)]">
                        ${total.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="p-4 border-t border-gray-200 bg-white">
            <button
              onClick={handleCheckout}
              className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-4 rounded-xl hover:shadow-lg transition-all"
            >
              Confirmar Pedido - ${total.toLocaleString()}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
