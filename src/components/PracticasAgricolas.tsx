import { Plus, ChevronLeft, Search, Calendar, Droplets, Sprout, Bug, Scissors } from 'lucide-react';
import { useState } from 'react';

interface Practica {
  id: string;
  tipo: 'riego' | 'fertilizacion' | 'fumigacion' | 'poda' | 'siembra' | 'cosecha';
  cultivo: string;
  fecha: string;
  descripcion: string;
  responsable: string;
  notas: string;
}

interface PracticasAgricolasProps {
  onBack: () => void;
}

export function PracticasAgricolas({ onBack }: PracticasAgricolasProps) {
  const [practicas, setPracticas] = useState<Practica[]>([
    {
      id: '1',
      tipo: 'riego',
      cultivo: 'Tomate Chonto',
      fecha: '2024-02-03',
      descripcion: 'Riego por goteo',
      responsable: 'Juan Pérez',
      notas: 'Sistema automatizado, 2 horas',
    },
    {
      id: '2',
      tipo: 'fertilizacion',
      cultivo: 'Papa Criolla',
      fecha: '2024-02-02',
      descripcion: 'Fertilización orgánica',
      responsable: 'María López',
      notas: 'Compost orgánico 50kg por hectárea',
    },
    {
      id: '3',
      tipo: 'fumigacion',
      cultivo: 'Tomate Chonto',
      fecha: '2024-02-01',
      descripcion: 'Control de plagas preventivo',
      responsable: 'Carlos Gómez',
      notas: 'Producto orgánico certificado',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [filterTipo, setFilterTipo] = useState<string>('todos');
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    tipo: 'riego' as Practica['tipo'],
    cultivo: '',
    fecha: '',
    descripcion: '',
    responsable: '',
    notas: '',
  });

  const tiposPractica = [
    { id: 'riego', name: 'Riego', icon: Droplets, color: 'text-blue-600', bg: 'bg-blue-50' },
    { id: 'fertilizacion', name: 'Fertilización', icon: Sprout, color: 'text-green-600', bg: 'bg-green-50' },
    { id: 'fumigacion', name: 'Fumigación', icon: Bug, color: 'text-red-600', bg: 'bg-red-50' },
    { id: 'poda', name: 'Poda', icon: Scissors, color: 'text-orange-600', bg: 'bg-orange-50' },
    { id: 'siembra', name: 'Siembra', icon: Sprout, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { id: 'cosecha', name: 'Cosecha', icon: Package, color: 'text-yellow-600', bg: 'bg-yellow-50' },
  ];

  const handleOpenModal = () => {
    setFormData({
      tipo: 'riego',
      cultivo: '',
      fecha: new Date().toISOString().split('T')[0],
      descripcion: '',
      responsable: '',
      notas: '',
    });
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newPractica: Practica = {
      id: Date.now().toString(),
      ...formData,
    };

    setPracticas([newPractica, ...practicas]);
    handleCloseModal();
  };

  const getTipoInfo = (tipo: string) => {
    return tiposPractica.find(t => t.id === tipo) || tiposPractica[0];
  };

  const filteredPracticas = practicas.filter(p => {
    const matchesTipo = filterTipo === 'todos' || p.tipo === filterTipo;
    const matchesSearch = 
      p.cultivo.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.descripcion.toLowerCase().includes(searchTerm.toLowerCase()) ||
      p.responsable.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesTipo && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-4 hover:opacity-80">
          <ChevronLeft className="w-6 h-6" />
          <span className="font-semibold">Volver</span>
        </button>
        <h1 className="text-2xl font-bold mb-2">Prácticas Agrícolas</h1>
        <p className="text-white/80 text-sm">Registra las actividades de tu finca</p>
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
              placeholder="Buscar práctica..."
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[var(--color-agricultural-green)]"
            />
          </div>
        </div>

        {/* Filtros por tipo */}
        <div className="flex gap-2 overflow-x-auto pb-3 mb-4 scrollbar-hide">
          <button
            onClick={() => setFilterTipo('todos')}
            className={`flex-shrink-0 px-4 py-2 rounded-full font-semibold text-sm transition-all ${
              filterTipo === 'todos'
                ? 'bg-[var(--color-agricultural-green)] text-white shadow-md'
                : 'bg-white text-gray-700 border border-gray-200'
            }`}
          >
            Todos
          </button>
          {tiposPractica.map((tipo) => (
            <button
              key={tipo.id}
              onClick={() => setFilterTipo(tipo.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full font-semibold text-sm transition-all ${
                filterTipo === tipo.id
                  ? 'bg-[var(--color-agricultural-green)] text-white shadow-md'
                  : 'bg-white text-gray-700 border border-gray-200'
              }`}
            >
              {tipo.name}
            </button>
          ))}
        </div>

        {/* Botón agregar */}
        <button
          onClick={handleOpenModal}
          className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold py-3.5 rounded-xl hover:shadow-lg transition-all mb-4 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Registrar Nueva Práctica
        </button>

        {/* Timeline de prácticas */}
        <div className="space-y-4">
          {filteredPracticas.map((practica, index) => {
            const tipoInfo = getTipoInfo(practica.tipo);
            const Icon = tipoInfo.icon;

            return (
              <div key={practica.id} className="relative">
                {/* Línea del timeline */}
                {index !== filteredPracticas.length - 1 && (
                  <div className="absolute left-6 top-14 bottom-0 w-0.5 bg-gray-200 -mb-4"></div>
                )}

                <div className="bg-white rounded-xl shadow-sm p-4 flex gap-4">
                  {/* Icono */}
                  <div className={`${tipoInfo.bg} ${tipoInfo.color} w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0`}>
                    <Icon className="w-6 h-6" />
                  </div>

                  {/* Contenido */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <h3 className="font-bold text-gray-900">{tipoInfo.name}</h3>
                        <p className="text-sm text-gray-600">{practica.cultivo}</p>
                      </div>
                      <div className="flex items-center gap-1 text-xs text-gray-500">
                        <Calendar className="w-3 h-3" />
                        <span>{practica.fecha}</span>
                      </div>
                    </div>

                    <p className="text-sm text-gray-700 mb-2">{practica.descripcion}</p>

                    {practica.notas && (
                      <div className="bg-gray-50 rounded-lg p-2 mb-2">
                        <p className="text-xs text-gray-600">{practica.notas}</p>
                      </div>
                    )}

                    <div className="flex items-center gap-2 text-xs text-gray-500">
                      <div className="w-6 h-6 bg-gray-200 rounded-full flex items-center justify-center font-bold text-gray-600">
                        {practica.responsable[0]}
                      </div>
                      <span>{practica.responsable}</span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {filteredPracticas.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No se encontraron prácticas registradas</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">Registrar Práctica</h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tipo de práctica *
                  </label>
                  <select
                    value={formData.tipo}
                    onChange={(e) => setFormData({ ...formData, tipo: e.target.value as Practica['tipo'] })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] bg-white"
                    required
                  >
                    {tiposPractica.map((tipo) => (
                      <option key={tipo.id} value={tipo.id}>{tipo.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Cultivo *
                  </label>
                  <input
                    type="text"
                    value={formData.cultivo}
                    onChange={(e) => setFormData({ ...formData, cultivo: e.target.value })}
                    placeholder="Ej: Tomate Chonto"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fecha *
                  </label>
                  <input
                    type="date"
                    value={formData.fecha}
                    onChange={(e) => setFormData({ ...formData, fecha: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Descripción *
                  </label>
                  <input
                    type="text"
                    value={formData.descripcion}
                    onChange={(e) => setFormData({ ...formData, descripcion: e.target.value })}
                    placeholder="Ej: Riego por goteo"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Responsable *
                  </label>
                  <input
                    type="text"
                    value={formData.responsable}
                    onChange={(e) => setFormData({ ...formData, responsable: e.target.value })}
                    placeholder="Nombre del responsable"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Notas adicionales
                  </label>
                  <textarea
                    value={formData.notas}
                    onChange={(e) => setFormData({ ...formData, notas: e.target.value })}
                    placeholder="Detalles adicionales..."
                    rows={3}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] resize-none"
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
                    Registrar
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

function Package({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
    </svg>
  );
}
