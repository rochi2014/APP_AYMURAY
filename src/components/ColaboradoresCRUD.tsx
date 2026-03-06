import { Plus, Edit, Trash2, ChevronLeft, Search, Phone, Mail, Calendar, MapPin, Star } from 'lucide-react';
import { useState } from 'react';

interface Colaborador {
  id: string;
  nombre: string;
  telefono: string;
  email: string;
  especialidad: string;
  fechaIngreso: string;
  salario: number;
  estado: 'activo' | 'inactivo';
  calificacion: number;
  ubicacion: string;
}

interface ColaboradoresCRUDProps {
  onBack: () => void;
}

export function ColaboradoresCRUD({ onBack }: ColaboradoresCRUDProps) {
  const [colaboradores, setColaboradores] = useState<Colaborador[]>([
    {
      id: '1',
      nombre: 'Juan Pérez García',
      telefono: '+57 300 123 4567',
      email: 'juan.perez@ejemplo.com',
      especialidad: 'Riego y mantenimiento',
      fechaIngreso: '2023-06-15',
      salario: 1500000,
      estado: 'activo',
      calificacion: 4.8,
      ubicacion: 'Zipaquirá',
    },
    {
      id: '2',
      nombre: 'María López Santos',
      telefono: '+57 310 987 6543',
      email: 'maria.lopez@ejemplo.com',
      especialidad: 'Fertilización orgánica',
      fechaIngreso: '2023-08-20',
      salario: 1600000,
      estado: 'activo',
      calificacion: 4.9,
      ubicacion: 'Chía',
    },
    {
      id: '3',
      nombre: 'Carlos Gómez Ruiz',
      telefono: '+57 320 456 7890',
      email: 'carlos.gomez@ejemplo.com',
      especialidad: 'Control de plagas',
      fechaIngreso: '2024-01-10',
      salario: 1400000,
      estado: 'activo',
      calificacion: 4.6,
      ubicacion: 'Cajicá',
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingColaborador, setEditingColaborador] = useState<Colaborador | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const [formData, setFormData] = useState({
    nombre: '',
    telefono: '',
    email: '',
    especialidad: '',
    fechaIngreso: '',
    salario: '',
    ubicacion: '',
  });

  const handleOpenModal = (colaborador?: Colaborador) => {
    if (colaborador) {
      setEditingColaborador(colaborador);
      setFormData({
        nombre: colaborador.nombre,
        telefono: colaborador.telefono,
        email: colaborador.email,
        especialidad: colaborador.especialidad,
        fechaIngreso: colaborador.fechaIngreso,
        salario: colaborador.salario.toString(),
        ubicacion: colaborador.ubicacion,
      });
    } else {
      setEditingColaborador(null);
      setFormData({
        nombre: '',
        telefono: '',
        email: '',
        especialidad: '',
        fechaIngreso: new Date().toISOString().split('T')[0],
        salario: '',
        ubicacion: '',
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingColaborador(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (editingColaborador) {
      setColaboradores(colaboradores.map(c => 
        c.id === editingColaborador.id 
          ? {
              ...c,
              nombre: formData.nombre,
              telefono: formData.telefono,
              email: formData.email,
              especialidad: formData.especialidad,
              fechaIngreso: formData.fechaIngreso,
              salario: Number(formData.salario),
              ubicacion: formData.ubicacion,
            }
          : c
      ));
    } else {
      const newColaborador: Colaborador = {
        id: Date.now().toString(),
        nombre: formData.nombre,
        telefono: formData.telefono,
        email: formData.email,
        especialidad: formData.especialidad,
        fechaIngreso: formData.fechaIngreso,
        salario: Number(formData.salario),
        estado: 'activo',
        calificacion: 5.0,
        ubicacion: formData.ubicacion,
      };
      setColaboradores([newColaborador, ...colaboradores]);
    }

    handleCloseModal();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Estás seguro de eliminar este colaborador?')) {
      setColaboradores(colaboradores.filter(c => c.id !== id));
    }
  };

  const toggleEstado = (id: string) => {
    setColaboradores(colaboradores.map(c =>
      c.id === id
        ? { ...c, estado: (c.estado === 'activo' ? 'inactivo' : 'activo') as Colaborador['estado'] }
        : c
    ));
  };

  const filteredColaboradores = colaboradores.filter(c => 
    c.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.especialidad.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.ubicacion.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getEstadoColor = (estado: string) => {
    return estado === 'activo' 
      ? 'bg-green-100 text-green-700' 
      : 'bg-gray-100 text-gray-700';
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-city-blue)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-8">
        <button onClick={onBack} className="flex items-center gap-2 mb-4 hover:opacity-80">
          <ChevronLeft className="w-6 h-6" />
          <span className="font-semibold">Volver</span>
        </button>
        <h1 className="text-2xl font-bold mb-2">Colaboradores</h1>
        <p className="text-white/80 text-sm">Gestiona tu equipo de trabajo</p>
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
              placeholder="Buscar colaborador..."
              className="w-full pl-10 pr-4 py-2.5 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-[var(--color-city-blue)]"
            />
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-[var(--color-agricultural-green)]">
              {colaboradores.filter(c => c.estado === 'activo').length}
            </div>
            <div className="text-xs text-gray-600">Activos</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-[var(--color-city-blue)]">
              {colaboradores.length}
            </div>
            <div className="text-xs text-gray-600">Total</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm text-center">
            <div className="text-2xl font-bold text-[var(--color-harvest-orange)]">
              {(colaboradores.reduce((sum, c) => sum + c.calificacion, 0) / colaboradores.length).toFixed(1)}
            </div>
            <div className="text-xs text-gray-600">Promedio ⭐</div>
          </div>
        </div>

        {/* Botón agregar */}
        <button
          onClick={() => handleOpenModal()}
          className="w-full bg-gradient-to-r from-[var(--color-city-blue)] to-[var(--color-trust-teal)] text-white font-semibold py-3.5 rounded-xl hover:shadow-lg transition-all mb-4 flex items-center justify-center gap-2"
        >
          <Plus className="w-5 h-5" />
          Agregar Colaborador
        </button>

        {/* Lista de colaboradores */}
        <div className="space-y-4">
          {filteredColaboradores.map((colaborador) => (
            <div key={colaborador.id} className="bg-white rounded-xl shadow-sm p-4">
              <div className="flex items-start gap-3 mb-3">
                <div className="w-12 h-12 bg-gradient-to-br from-[var(--color-city-blue)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white font-bold text-lg flex-shrink-0">
                  {colaborador.nombre.split(' ').map(n => n[0]).join('').substring(0, 2)}
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-1">
                    <div>
                      <h3 className="font-bold text-gray-900">{colaborador.nombre}</h3>
                      <p className="text-sm text-gray-600">{colaborador.especialidad}</p>
                    </div>
                    <span className={`text-xs font-semibold px-2 py-1 rounded-full ${getEstadoColor(colaborador.estado)}`}>
                      {colaborador.estado}
                    </span>
                  </div>
                  
                  {/* Calificación */}
                  <div className="flex items-center gap-1 mb-2">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm font-semibold text-gray-700">{colaborador.calificacion}</span>
                  </div>
                </div>
              </div>

              {/* Información de contacto */}
              <div className="grid grid-cols-1 gap-2 mb-3 bg-gray-50 rounded-lg p-3">
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Phone className="w-3 h-3" />
                  <span>{colaborador.telefono}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Mail className="w-3 h-3" />
                  <span>{colaborador.email}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <MapPin className="w-3 h-3" />
                  <span>{colaborador.ubicacion}</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-600">
                  <Calendar className="w-3 h-3" />
                  <span>Ingresó: {colaborador.fechaIngreso}</span>
                </div>
              </div>

              {/* Salario */}
              <div className="bg-green-50 rounded-lg p-2 mb-3">
                <div className="text-xs text-gray-600">Salario mensual</div>
                <div className="text-lg font-bold text-[var(--color-agricultural-green)]">
                  ${colaborador.salario.toLocaleString()}
                </div>
              </div>

              {/* Acciones */}
              <div className="flex gap-2">
                <button
                  onClick={() => toggleEstado(colaborador.id)}
                  className={`flex-1 ${
                    colaborador.estado === 'activo' ? 'bg-yellow-50 text-yellow-600' : 'bg-green-50 text-green-600'
                  } py-2 rounded-lg font-semibold text-sm hover:opacity-80 transition-all`}
                >
                  {colaborador.estado === 'activo' ? 'Desactivar' : 'Activar'}
                </button>
                <button
                  onClick={() => handleOpenModal(colaborador)}
                  className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-semibold text-sm hover:bg-blue-100 transition-colors flex items-center justify-center gap-1"
                >
                  <Edit className="w-4 h-4" />
                  Editar
                </button>
                <button
                  onClick={() => handleDelete(colaborador.id)}
                  className="flex-1 bg-red-50 text-red-600 py-2 rounded-lg font-semibold text-sm hover:bg-red-100 transition-colors flex items-center justify-center gap-1"
                >
                  <Trash2 className="w-4 h-4" />
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>

        {filteredColaboradores.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-400">No se encontraron colaboradores</p>
          </div>
        )}
      </div>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h2 className="text-xl font-bold mb-4">
                {editingColaborador ? 'Editar Colaborador' : 'Nuevo Colaborador'}
              </h2>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre completo *
                  </label>
                  <input
                    type="text"
                    value={formData.nombre}
                    onChange={(e) => setFormData({ ...formData, nombre: e.target.value })}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Teléfono *
                  </label>
                  <input
                    type="tel"
                    value={formData.telefono}
                    onChange={(e) => setFormData({ ...formData, telefono: e.target.value })}
                    placeholder="+57 300 123 4567"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="correo@ejemplo.com"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Especialidad *
                  </label>
                  <input
                    type="text"
                    value={formData.especialidad}
                    onChange={(e) => setFormData({ ...formData, especialidad: e.target.value })}
                    placeholder="Ej: Riego y mantenimiento"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Ubicación *
                  </label>
                  <input
                    type="text"
                    value={formData.ubicacion}
                    onChange={(e) => setFormData({ ...formData, ubicacion: e.target.value })}
                    placeholder="Ciudad"
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Fecha de ingreso *
                    </label>
                    <input
                      type="date"
                      value={formData.fechaIngreso}
                      onChange={(e) => setFormData({ ...formData, fechaIngreso: e.target.value })}
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Salario mensual *
                    </label>
                    <input
                      type="number"
                      value={formData.salario}
                      onChange={(e) => setFormData({ ...formData, salario: e.target.value })}
                      placeholder="1500000"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-city-blue)]"
                      required
                      min="0"
                    />
                  </div>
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
                    className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-city-blue)] to-[var(--color-trust-teal)] text-white font-semibold rounded-xl hover:shadow-lg"
                  >
                    {editingColaborador ? 'Guardar Cambios' : 'Agregar'}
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
