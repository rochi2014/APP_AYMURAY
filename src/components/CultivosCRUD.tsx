import { Plus, Edit, Trash2, ChevronLeft, Search, Calendar, MapPin } from 'lucide-react';
import { useState } from 'react';

interface Cultivo {
  id: string;
  nombre: string;
  area: string;
  fechaSiembra: string;
  estado: 'siembra' | 'crecimiento' | 'cosecha' | 'postcosecha';
  progreso: number;
  ubicacion: string;
  imagen?: string;
}

interface CultivosCRUDProps {
  onBack: () => void;
}

export function CultivosCRUD({ onBack }: CultivosCRUDProps) {
  const [cultivos, setCultivos] = useState<Cultivo[]>([
    {
      id: '1',
      nombre: 'Tomate Chonto',
      area: '2.5 hectáreas',
      fechaSiembra: '2024-01-15',
      estado: 'crecimiento',
      progreso: 65,
      ubicacion: 'Lote A',
      imagen: 'https://images.unsplash.com/photo-1585428311604-98738fc5687a?w=400',
    },
    {
      id: '2',
      nombre: 'Papa Criolla',
      area: '1.8 hectáreas',
      fechaSiembra: '2023-12-10',
      estado: 'cosecha',
      progreso: 100,
      ubicacion: 'Lote B',
      imagen: 'https://images.unsplash.com/photo-1659260966971-ea0d82e9f28b?w=400',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingCultivo, setEditingCultivo] = useState<Cultivo | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    nombre: '',
    area: '',
    fechaSiembra: '',
    estado: 'siembra' as Cultivo['estado'],
    ubicacion: '',
  });

  const handleOpenModal = (cultivo?: Cultivo) => {
    if (cultivo) {
      setEditingCultivo(cultivo);
      setFormData({
        nombre: cultivo.nombre,
        area: cultivo.area,
        fechaSiembra: cultivo.fechaSiembra,
        estado: cultivo.estado,
        ubicacion: cultivo.ubicacion,
      });
    } else {
      setEditingCultivo(null);
      setFormData({
        nombre: '',
        area: '',
        fechaSiembra: '',
        estado: 'siembra',
        ubicacion: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingCultivo(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingCultivo) {
      // Editar cultivo existente
      setCultivos(cultivos.map(c => 
        c.id === editingCultivo.id 
          ? { ...c, ...formData, progreso: calculateProgreso(formData.estado) }
          : c
      ));
    } else {
      // Crear nuevo cultivo
      const newCultivo: Cultivo = {
        id: Date.now().toString(),
        ...formData,
        progreso: calculateProgreso(formData.estado),
        imagen: getRandomImage(),
      };
      setCultivos([newCultivo, ...cultivos]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este cultivo?')) {
      setCultivos(cultivos.filter(c => c.id !== id));
    }
  };

  const calculateProgreso = (estado: string) => {
    const progresos = { siembra: 20, crecimiento: 60, cosecha: 100, postcosecha: 100 };
    return progresos[estado as keyof typeof progresos] || 0;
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
      siembra: 'bg-blue-100 text-blue-700',
      crecimiento: 'bg-yellow-100 text-yellow-700',
      cosecha: 'bg-green-100 text-green-700',
      postcosecha: 'bg-purple-100 text-purple-700',
    };
    return colors[estado as keyof typeof colors] || 'bg-gray-100 text-gray-700';
  };

  const filteredCultivos = cultivos.filter(c => 
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-4 hover:opacity-80">
          <ChevronLeft className="w-6 h-6" />
          <span className="font-semibold">Volver</span>
        </button>
        <h1 className="text-2xl font-bold mb-2">Mis Cultivos</h1>
        <p className="text-white/80 text-sm">Gestiona todos tus cultivos</p>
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
              placeholder="Buscar cultivo..."
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[var(--color-agricultural-green)]"
            />
          </div>
        </div>

        {/* Botón agregar */}
        <button
          onClick={() => handleOpenModal()}
          className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold py-3.5 rounded-xl hover:shadow-lg transition-all mb-4 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Agregar Nuevo Cultivo
        </button>

        {/* Lista de cultivos */}
        <div className="space-y-4">
          {filteredCultivos.map((cultivo) => (
            <div key={cultivo.id} className="bg-white rounded-xl shadow-sm overflow-hidden">
              <div className="flex">
                {cultivo.imagen && (
                  <img
                    src={cultivo.imagen}
                    alt={cultivo.nombre}
                    className="w-24 h-24 object-cover"
                  />
                )}
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-bold text-gray-900">{cultivo.nombre}</h3>
                      <p className="text-sm text-gray-600">{cultivo.area}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getEstadoColor(cultivo.estado)}`}>
                      {cultivo.estado}
                    </span>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-gray-600 mb-3">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      <span>{cultivo.fechaSiembra}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <MapPin className="w-4 h-4" />
                      <span>{cultivo.ubicacion}</span>
                    </div>
                  </div>

                  {/* Barra de progreso */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="text-gray-600">Progreso</span>
                      <span className="font-semibold text-[var(--color-agricultural-green)]">{cultivo.progreso}%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] h-2 rounded-full transition-all"
                        style={{ width: `${cultivo.progreso}%` }}
                      />
                    </div>
                  </div>

                  {/* Acciones */}
                  <div className="flex gap-2">
                    <button
                      onClick={() => handleOpenModal(cultivo)}
                      className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-semibold text-sm hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </button>
                    <button
                      onClick={() => handleDelete(cultivo.id)}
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

        {filteredCultivos.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No se encontraron cultivos</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingCultivo ? 'Editar Cultivo' : 'Nuevo Cultivo'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre del cultivo *
                  </label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Área cultivada *
                  </label>
                  <input
                    type="text"
                    value={formData.area}
                    onChange={(e) => setFormData({ ...formData, area: e.target.value })}
                    placeholder="Ej: 2.5 hectáreas"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fecha de siembra *
                  </label>
                  <input
                    type="date"
                    value={formData.fechaSiembra}
                    onChange={(e) => setFormData({ ...formData, fechaSiembra: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Estado actual *
                  </label>
                  <select
                    value={formData.estado}
                    onChange={(e) => setFormData({ ...formData, estado: e.target.value as Cultivo['estado'] })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] bg-white"
                    required
                  >
                    <option value="siembra">Siembra</option>
                    <option value="crecimiento">Crecimiento</option>
                    <option value="cosecha">Cosecha</option>
                    <option value="postcosecha">Post-cosecha</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ubicación *
                  </label>
                  <input
                    type="text"
                    value={formData.ubicacion}
                    onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                    placeholder="Ej: Lote A"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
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
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold rounded-xl hover:shadow-lg"
                  >
                    {editingCultivo ? 'Guardar Cambios' : 'Crear Cultivo'}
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
