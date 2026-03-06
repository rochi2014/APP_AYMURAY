import { Plus, Edit, Trash2, ChevronLeft, Search, Calendar, DollarSign, Package } from 'lucide-react';
import { useState } from 'react';

interface Oferta {
  id: string;
  producto: string;
  cantidad: number;
  unidad: string;
  precioUnitario: number;
  fechaInicio: string;
  fechaFin: string;
  estado: 'activa' | 'pausada' | 'finalizada';
  descripcion: string;
  imagen?: string;
}

interface OfertasCRUDProps {
  onBack: () => void;
}

export function OfertasCRUD({ onBack }: OfertasCRUDProps) {
  const [ofertas, setOfertas] = useState<Oferta[]>([
    {
      id: '1',
      producto: 'Tomate Chonto Orgánico',
      cantidad: 150,
      unidad: 'kg',
      precioUnitario: 3500,
      fechaInicio: '2024-02-01',
      fechaFin: '2024-02-15',
      estado: 'activa',
      descripcion: 'Tomates frescos de cultivo orgánico',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?w=400',
    },
    {
      id: '2',
      producto: 'Papa Criolla Premium',
      cantidad: 200,
      unidad: 'kg',
      precioUnitario: 2800,
      fechaInicio: '2024-02-01',
      fechaFin: '2024-02-20',
      estado: 'activa',
      descripcion: 'Papa criolla de excelente calidad',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?w=400',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingOferta, setEditingOferta] = useState<Oferta | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    producto: '',
    cantidad: '',
    unidad: 'kg',
    precioUnitario: '',
    fechaInicio: '',
    fechaFin: '',
    descripcion: '',
  });

  const handleOpenModal = (oferta?: Oferta) => {
    if (oferta) {
      setEditingOferta(oferta);
      setFormData({
        producto: oferta.producto,
        cantidad: oferta.cantidad.toString(),
        unidad: oferta.unidad,
        precioUnitario: oferta.precioUnitario.toString(),
        fechaInicio: oferta.fechaInicio,
        fechaFin: oferta.fechaFin,
        descripcion: oferta.descripcion,
      });
    } else {
      setEditingOferta(null);
      setFormData({
        producto: '',
        cantidad: '',
        unidad: 'kg',
        precioUnitario: '',
        fechaInicio: '',
        fechaFin: '',
        descripcion: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingOferta(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingOferta) {
      setOfertas(ofertas.map(o => 
        o.id === editingOferta.id 
          ? {
              ...o,
              producto: formData.producto,
              cantidad: Number(formData.cantidad),
              unidad: formData.unidad,
              precioUnitario: Number(formData.precioUnitario),
              fechaInicio: formData.fechaInicio,
              fechaFin: formData.fechaFin,
              descripcion: formData.descripcion,
            }
          : o
      ));
    } else {
      const newOferta: Oferta = {
        id: Date.now().toString(),
        producto: formData.producto,
        cantidad: Number(formData.cantidad),
        unidad: formData.unidad,
        precioUnitario: Number(formData.precioUnitario),
        fechaInicio: formData.fechaInicio,
        fechaFin: formData.fechaFin,
        estado: 'activa',
        descripcion: formData.descripcion,
        imagen: getRandomImage(),
      };
      setOfertas([newOferta, ...ofertas]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar esta oferta?')) {
      setOfertas(ofertas.filter(o => o.id !== id));
    }
  };

  const toggleEstado = (id: string) => {
    setOfertas(ofertas.map(o =>
      o.id === id
        ? { ...o, estado: (o.estado === 'activa' ? 'pausada' : 'activa') as Oferta['estado'] }
        : o
    ));
  };

  const getRandomImage = () => {
    const images = [
      'https://images.unsplash.com/photo-1585428311604-98738fc5687a?w=400',
      'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?w=400',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400',
    ];
    return images[Math.floor(Math.random() * images.length)];
  };

  const getEstadoColor = (estado: string) => {
    const colors = {
      activa: 'bg-green-100 text-green-700',
      pausada: 'bg-yellow-100 text-yellow-700',
      finalizada: 'bg-gray-100 text-gray-700',
    };
    return colors[estado as keyof typeof colors];
  };

  const filteredOfertas = ofertas.filter(o => 
    o.producto.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-harvest-orange)] to-[var(--color-agricultural-green)] text-white px-4 pt-6 pb-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-4 hover:opacity-80">
          <ChevronLeft className="w-6 h-6" />
          <span className="font-semibold">Volver</span>
        </button>
        <h1 className="text-2xl font-bold mb-2">Mis Ofertas</h1>
        <p className="text-white/80 text-sm">Gestiona tus ofertas de productos</p>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 -mt-4">
        {/* Búsqueda */}
        <div className="bg-white rounded-xl shadow-sm p-4 mb-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar oferta..."
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[var(--color-harvest-orange)]"
            />
          </div>
        </div>

        {/* Botón agregar */}
        <button
          onClick={() => handleOpenModal()}
          className="w-full bg-gradient-to-r from-[var(--color-harvest-orange)] to-[var(--color-agricultural-green)] text-white font-semibold py-3.5 rounded-xl hover:shadow-lg transition-all mb-4 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Crear Nueva Oferta
        </button>

        {/* Lista de ofertas */}
        <div className="space-y-4">
          {filteredOfertas.map((oferta) => (
            <div key={oferta.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="flex">
                {oferta.imagen && (
                  <img
                    src={oferta.imagen}
                    alt={oferta.producto}
                    className="w-24 h-24 object-cover"
                  />
                )}
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{oferta.producto}</h3>
                      <p className="text-sm text-gray-600">{oferta.descripcion}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getEstadoColor(oferta.estado)}`}>
                      {oferta.estado}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Package className="w-4 h-4" />
                      <span>{oferta.cantidad} {oferta.unidad}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <DollarSign className="w-4 h-4" />
                      <span>${oferta.precioUnitario.toLocaleString()} / {oferta.unidad}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{oferta.fechaInicio}</span>
                    </div>
                    <div className="flex items-center gap-1 text-xs text-gray-600">
                      <Calendar className="w-4 h-4" />
                      <span>{oferta.fechaFin}</span>
                    </div>
                  </div>

                  {/* Total */}
                  <div className="bg-green-50 rounded-lg p-2 mb-3">
                    <div className="text-xs text-gray-600">Valor total</div>
                    <div className="text-lg font-bold text-[var(--color-agricultural-green)]">
                      ${(oferta.cantidad * oferta.precioUnitario).toLocaleString()}
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleEstado(oferta.id)}
                      className={`flex-1 ${
                        oferta.estado === 'activa' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                      } py-2 rounded-lg font-semibold text-sm hover:opacity-80 transition-all`}
                    >
                      {oferta.estado === 'activa' ? 'Pausar' : 'Activar'}
                    </button>
                    <button
                      onClick={() => handleOpenModal(oferta)}
                      className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-semibold text-sm hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(oferta.id)}
                      className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-semibold text-sm hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                    >
                      <Trash2 className="w-4 h-4" />
                      Eliminar
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredOfertas.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No se encontraron ofertas</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingOferta ? 'Editar Oferta' : 'Nueva Oferta'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Producto *
                  </label>
                  <input
                    type="text"
                    value={formData.producto}
                    onChange={(e) => setFormData({ ...formData, producto: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)]"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Cantidad *
                    </label>
                    <input
                      type="number"
                      value={formData.cantidad}
                      onChange={(e) => setFormData({ ...formData, cantidad: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)]"
                      required
                      min="1"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Unidad *
                    </label>
                    <select
                      value={formData.unidad}
                      onChange={(e) => setFormData({ ...formData, unidad: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)] bg-white"
                      required
                    >
                      <option value="kg">Kilogramos (kg)</option>
                      <option value="ton">Toneladas (ton)</option>
                      <option value="unidad">Unidad</option>
                      <option value="caja">Caja</option>
                      <option value="bulto">Bulto</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Precio unitario *
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="number"
                      value={formData.precioUnitario}
                      onChange={(e) => setFormData({ ...formData, precioUnitario: e.target.value })}
                      placeholder="3500"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)]"
                      required
                      min="0"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha inicio *
                    </label>
                    <input
                      type="date"
                      value={formData.fechaInicio}
                      onChange={(e) => setFormData({ ...formData, fechaInicio: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha fin *
                    </label>
                    <input
                      type="date"
                      value={formData.fechaFin}
                      onChange={(e) => setFormData({ ...formData, fechaFin: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)]"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    placeholder="Descripción de tu producto..."
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-harvest-orange)] resize-none"
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
                    type="button"
                    onClick={handleCloseModal}
                    className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-harvest-orange)] to-[var(--color-agricultural-green)] text-white font-semibold rounded-xl hover:shadow-lg"
                  >
                    {editingOferta ? 'Guardar Cambios' : 'Crear Oferta'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
