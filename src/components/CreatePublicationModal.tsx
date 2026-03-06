import { X, Image as ImageIcon, Upload } from 'lucide-react';
import { useState } from 'react';

interface CreatePublicationModalProps {
  onClose: () => void;
  onSubmit: (publication: {
    title: string;
    description: string;
    category: string;
    image?: string;
  }) => void;
  userRole: string;
}

export function CreatePublicationModal({ onClose, onSubmit, userRole }: CreatePublicationModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [imagePreview, setImagePreview] = useState<string>('');

  const categories = {
    productor: ['Cosecha disponible', 'Técnica agrícola', 'Oferta especial', 'Pregunta'],
    consumidor: ['Busco producto', 'Recomendación', 'Pregunta'],
    proveedor: ['Nuevo producto', 'Oferta especial', 'Anuncio'],
    colaborador: ['Disponible para trabajar', 'Experiencia', 'Pregunta'],
    transportador: ['Servicio disponible', 'Ruta nueva', 'Anuncio'],
    'centro-acopio': ['Capacidad disponible', 'Anuncio', 'Oferta'],
    asociacion: ['Evento', 'Proyecto', 'Beneficio', 'Anuncio'],
  };

  const roleCategories = categories[userRole as keyof typeof categories] || categories.productor;

  const handleImageSimulation = () => {
    // Simular carga de imagen con placeholder
    const placeholders = [
      'https://images.unsplash.com/photo-1560493676-04071c5f467b?w=400',
      'https://images.unsplash.com/photo-1464226184884-fa280b87c399?w=400',
      'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=400',
    ];
    setImagePreview(placeholders[Math.floor(Math.random() * placeholders.length)]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!title || !description || !category) {
      alert('Por favor completa todos los campos obligatorios');
      return;
    }

    onSubmit({
      title,
      description,
      category,
      image: imagePreview || undefined,
    });

    // Reset form
    setTitle('');
    setDescription('');
    setCategory('');
    setImagePreview('');
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Nueva Publicación</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Título *
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Ej: Tomates orgánicos disponibles"
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Categoría *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors appearance-none bg-white cursor-pointer"
              required
            >
              <option value="">Selecciona una categoría</option>
              {roleCategories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción *
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Describe tu publicación en detalle..."
              rows={4}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors resize-none"
              required
            />
            <p className="text-xs text-gray-500 mt-1">{description.length} caracteres</p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Imagen (opcional)
            </label>
            {imagePreview ? (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="w-full h-48 object-cover rounded-xl"
                />
                <button
                  type="button"
                  onClick={() => setImagePreview('')}
                  className="absolute top-2 right-2 bg-red-500 text-white p-2 rounded-full hover:bg-red-600 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleImageSimulation}
                className="w-full border-2 border-dashed border-gray-300 rounded-xl p-8 hover:border-[var(--color-agricultural-green)] hover:bg-green-50 transition-all flex flex-col items-center gap-2"
              >
                <Upload className="w-8 h-8 text-gray-400" />
                <span className="text-sm font-semibold text-gray-600">
                  Click para agregar imagen
                </span>
                <span className="text-xs text-gray-500">(simulado)</span>
              </button>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-[1.02]"
            >
              Publicar
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
