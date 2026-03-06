import { ChevronLeft, User, MapPin, Phone, Mail, Edit, Building, Users, Settings, HelpCircle, LogOut } from 'lucide-react';
import { useState } from 'react';
import { EditProfileModal } from './EditProfileModal';

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  location: string;
  bio: string;
  role: string;
}

interface PerfilViewProps {
  onBack: () => void;
  onNavigate: (view: string) => void;
  onLogout?: () => void;
  onChangeRole?: (role: string) => void;
  userRole?: string;
  userProfile?: UserProfile;
  onUpdateProfile?: (profile: UserProfile) => void;
}

export function PerfilView({ 
  onBack, 
  onNavigate, 
  onLogout, 
  onChangeRole, 
  userRole = 'productor',
  userProfile,
  onUpdateProfile
}: PerfilViewProps) {
  // Configuración de menú según el rol
  const getMenuOptions = () => {
    const commonOptions = [
      { id: 'editar-perfil', icon: Edit, label: 'Editar Perfil', color: 'text-blue-600', bg: 'bg-blue-50' },
      { id: 'configuracion', icon: Settings, label: 'Configuración', color: 'text-gray-600', bg: 'bg-gray-50' },
      { id: 'ayuda', icon: HelpCircle, label: 'Ayuda y Soporte', color: 'text-orange-600', bg: 'bg-orange-50' },
    ];

    const roleSpecificOptions: Record<string, any[]> = {
      'productor': [
        { id: 'mi-finca', icon: Building, label: 'Mi Finca', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'trazabilidad', icon: Users, label: 'Trazabilidad', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
      'consumidor': [
        { id: 'mis-pedidos', icon: Building, label: 'Mis Pedidos', color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 'favoritos', icon: Users, label: 'Favoritos', color: 'text-red-600', bg: 'bg-red-50' },
      ],
      'proveedor': [
        { id: 'mi-catalogo', icon: Building, label: 'Mi Catálogo', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'inventario', icon: Users, label: 'Inventario', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
      'colaborador': [
        { id: 'mis-trabajos', icon: Building, label: 'Mis Trabajos', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'certificaciones', icon: Users, label: 'Certificaciones', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
      'transportador': [
        { id: 'mis-vehiculos', icon: Building, label: 'Mis Vehículos', color: 'text-blue-600', bg: 'bg-blue-50' },
        { id: 'historial-rutas', icon: Users, label: 'Historial de Rutas', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
      'centro-acopio': [
        { id: 'mi-centro', icon: Building, label: 'Mi Centro', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'inventario', icon: Users, label: 'Inventario', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
      'asociacion': [
        { id: 'mi-asociacion', icon: Building, label: 'Mi Asociación', color: 'text-green-600', bg: 'bg-green-50' },
        { id: 'miembros', icon: Users, label: 'Miembros', color: 'text-purple-600', bg: 'bg-purple-50' },
      ],
    };

    const specific = roleSpecificOptions[userRole] || roleSpecificOptions['productor'];
    return [...commonOptions.slice(0, 1), ...specific, ...commonOptions.slice(1)];
  };

  // Información del perfil según el rol
  const getProfileInfo = () => {
    const profiles: Record<string, any> = {
      'productor': {
        name: 'Juan Rodríguez',
        role: 'Productor Agrícola',
        initials: 'JR',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '⭐ Premium', bg: 'bg-yellow-100', text: 'text-yellow-700' },
        ],
      },
      'consumidor': {
        name: 'María González',
        role: 'Consumidor',
        initials: 'MG',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '🏆 VIP', bg: 'bg-purple-100', text: 'text-purple-700' },
        ],
      },
      'proveedor': {
        name: 'Agroinsumos del Valle',
        role: 'Proveedor de Insumos',
        initials: 'AV',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '🛠️ Certificado', bg: 'bg-blue-100', text: 'text-blue-700' },
        ],
      },
      'colaborador': {
        name: 'Carlos Méndez',
        role: 'Colaborador Agrícola',
        initials: 'CM',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '⭐ 4.9', bg: 'bg-yellow-100', text: 'text-yellow-700' },
        ],
      },
      'transportador': {
        name: 'Transportes Rápidos S.A.',
        role: 'Servicio de Transporte',
        initials: 'TR',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '🚚 Certificado', bg: 'bg-blue-100', text: 'text-blue-700' },
        ],
      },
      'centro-acopio': {
        name: 'Centro Acopio Norte',
        role: 'Centro de Acopio',
        initials: 'CA',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '🏢 Certificado', bg: 'bg-blue-100', text: 'text-blue-700' },
        ],
      },
      'asociacion': {
        name: 'Asoprocafé',
        role: 'Asociación de Productores',
        initials: 'AP',
        badges: [
          { label: '✅ Verificado', bg: 'bg-green-100', text: 'text-green-700' },
          { label: '🤝 156 Miembros', bg: 'bg-purple-100', text: 'text-purple-700' },
        ],
      },
    };

    return profiles[userRole] || profiles['productor'];
  };

  const menuOptions = getMenuOptions();
  const profileInfo = getProfileInfo();

  const [isEditProfileModalOpen, setEditProfileModalOpen] = useState(false);
  const [showRoleSelector, setShowRoleSelector] = useState(false);

  const roles = [
    { id: 'productor', name: 'Productor Agrícola', icon: '🌾', color: 'from-green-500 to-emerald-600' },
    { id: 'consumidor', name: 'Consumidor', icon: '🛒', color: 'from-blue-500 to-cyan-600' },
    { id: 'proveedor', name: 'Proveedor de Insumos', icon: '🛠️', color: 'from-orange-500 to-amber-600' },
    { id: 'colaborador', name: 'Colaborador Agrícola', icon: '👨‍🌾', color: 'from-teal-500 to-green-600' },
    { id: 'transportador', name: 'Transportador', icon: '🚚', color: 'from-indigo-500 to-blue-600' },
    { id: 'centro-acopio', name: 'Centro de Acopio', icon: '🏢', color: 'from-purple-500 to-pink-600' },
    { id: 'asociacion', name: 'Asociación de Productores', icon: '🤝', color: 'from-violet-500 to-purple-600' },
  ];

  const handleRoleChange = (newRole: string) => {
    if (onChangeRole) {
      onChangeRole(newRole);
      setShowRoleSelector(false);
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white px-4 pt-6 pb-32">
        <div className="max-w-screen-lg mx-auto">
          <button onClick={onBack} className="flex items-center gap-2 mb-4 hover:opacity-80">
            <ChevronLeft className="w-6 h-6" />
            <span className="font-semibold">Volver</span>
          </button>
          <h1 className="text-2xl font-bold">Mi Perfil</h1>
        </div>
      </div>

      {/* Contenido */}
      <div className="max-w-screen-lg mx-auto px-4 -mt-24">
        {/* Card de perfil */}
        <div className="bg-white rounded-xl shadow-lg p-6 mb-4">
          <div className="flex items-start gap-4 mb-6">
            <div className="w-20 h-20 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white text-3xl font-bold flex-shrink-0">
              {profileInfo.initials}
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{profileInfo.name}</h2>
              <p className="text-gray-600 mb-3">{profileInfo.role}</p>
              <div className="flex flex-wrap gap-2">
                {profileInfo.badges.map((badge, index) => (
                  <span key={index} className={`${badge.bg} ${badge.text} text-xs font-semibold px-3 py-1 rounded-full`}>
                    {badge.label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Información de contacto */}
          <div className="space-y-3 border-t border-gray-100 pt-4">
            <div className="flex items-center gap-3 text-gray-600">
              <MapPin className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{userProfile?.location || 'Vereda El Rosal, Zipaquirá, Cundinamarca'}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Phone className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{userProfile?.phone || '+57 300 123 4567'}</span>
            </div>
            <div className="flex items-center gap-3 text-gray-600">
              <Mail className="w-5 h-5 flex-shrink-0" />
              <span className="text-sm">{userProfile?.email || 'usuario@aymurai.co'}</span>
            </div>
          </div>
        </div>

        {/* Stats rápidas */}
        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <div className="text-2xl font-bold text-[var(--color-agricultural-green)] mb-1">8</div>
            <div className="text-xs text-gray-600">Cultivos</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <div className="text-2xl font-bold text-[var(--color-harvest-orange)] mb-1">42</div>
            <div className="text-xs text-gray-600">Ventas</div>
          </div>
          <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center">
            <div className="text-2xl font-bold text-[var(--color-city-blue)] mb-1">4.8</div>
            <div className="text-xs text-gray-600">Calificación</div>
          </div>
        </div>

        {/* Opciones del menú */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden mb-4">
          {menuOptions.map((option, index) => {
            const Icon = option.icon;
            return (
              <button
                key={option.id}
                onClick={() => {
                  if (option.id === 'editar-perfil' && userProfile && onUpdateProfile) {
                    setEditProfileModalOpen(true);
                  } else {
                    onNavigate(option.id);
                  }
                }}
                className={`w-full flex items-center gap-4 p-4 hover:bg-gray-50 transition-colors ${ 
                  index !== menuOptions.length - 1 ? 'border-b border-gray-100' : ''
                }`}
              >
                <div className={`${option.bg} ${option.color} w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="flex-1 text-left font-semibold text-gray-900">{option.label}</span>
                <ChevronLeft className="w-5 h-5 text-gray-400 rotate-180" />
              </button>
            );
          })}
        </div>

        {/* Botón cambiar rol */}
        {onChangeRole && (
          <button
            onClick={() => setShowRoleSelector(true)}
            className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold py-3.5 rounded-xl hover:shadow-lg transition-all flex items-center justify-center gap-2 mb-3"
          >
            <Users className="w-5 h-5" />
            Cambiar Rol
          </button>
        )}

        {/* Botón cerrar sesión */}
        {onLogout && (
          <button
            onClick={onLogout}
            className="w-full bg-white border-2 border-red-200 text-red-600 font-semibold py-3.5 rounded-xl hover:bg-red-50 transition-colors flex items-center justify-center gap-2 mb-4"
          >
            <LogOut className="w-5 h-5" />
            Cerrar Sesión
          </button>
        )}

        {/* Versión */}
        <div className="text-center text-gray-400 text-xs pb-4">
          <p>AymurAI v1.0.0</p>
          <p className="mt-1">La cosecha del campo a la ciudad está lista</p>
        </div>
      </div>

      {/* Modal de edición de perfil */}
      {userProfile && onUpdateProfile && (
        <EditProfileModal
          isOpen={isEditProfileModalOpen}
          onClose={() => setEditProfileModalOpen(false)}
          userProfile={userProfile}
          onSave={(updated) => {
            onUpdateProfile(updated);
            setEditProfileModalOpen(false);
          }}
        />
      )}

      {/* Modal selector de roles */}
      {showRoleSelector && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Cambiar Rol</h2>
                <button
                  onClick={() => setShowRoleSelector(false)}
                  className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                >
                  <svg className="w-6 h-6 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <p className="text-gray-600 text-sm mb-6">
                Selecciona el rol con el que deseas explorar la aplicación. Puedes cambiar en cualquier momento.
              </p>

              <div className="space-y-3">
                {roles.map((role) => (
                  <button
                    key={role.id}
                    onClick={() => handleRoleChange(role.id)}
                    className={`w-full p-4 rounded-xl border-2 transition-all text-left ${
                      userRole === role.id
                        ? 'border-[var(--color-agricultural-green)] bg-green-50'
                        : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-14 h-14 bg-gradient-to-br ${role.color} rounded-xl flex items-center justify-center text-2xl flex-shrink-0 shadow-md`}>
                        {role.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900">{role.name}</div>
                        {userRole === role.id && (
                          <div className="text-xs text-green-600 font-semibold mt-1">✓ Rol actual</div>
                        )}
                      </div>
                      {userRole !== role.id && (
                        <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      )}
                    </div>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setShowRoleSelector(false)}
                className="w-full mt-6 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}