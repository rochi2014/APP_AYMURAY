import { X, User, Phone, Mail, MapPin, Building } from 'lucide-react';
import { useState, useEffect } from 'react';

interface UserProfile {
  name: string;
  phone: string;
  email: string;
  location: string;
  bio: string;
  role: string;
}

interface EditProfileModalProps {
  isOpen: boolean;
  userProfile: UserProfile;
  onClose: () => void;
  onSave: (profile: UserProfile) => void;
}

export function EditProfileModal({ isOpen, userProfile, onClose, onSave }: EditProfileModalProps) {
  const [name, setName] = useState(userProfile.name);
  const [phone, setPhone] = useState(userProfile.phone);
  const [email, setEmail] = useState(userProfile.email);
  const [location, setLocation] = useState(userProfile.location);
  const [bio, setBio] = useState(userProfile.bio);

  // Update local state when userProfile changes
  useEffect(() => {
    setName(userProfile.name);
    setPhone(userProfile.phone);
    setEmail(userProfile.email);
    setLocation(userProfile.location);
    setBio(userProfile.bio);
  }, [userProfile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !phone) {
      alert('Nombre y teléfono son obligatorios');
      return;
    }

    onSave({
      name,
      phone,
      email,
      location,
      bio,
      role: userProfile.role,
    });
  };

  const handleCancel = () => {
    // Reset to original values
    setName(userProfile.name);
    setPhone(userProfile.phone);
    setEmail(userProfile.email);
    setLocation(userProfile.location);
    setBio(userProfile.bio);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white">
          <h2 className="text-xl font-bold text-gray-900">Editar Perfil</h2>
          <button
            onClick={handleCancel}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-600" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Avatar section */}
          <div className="flex flex-col items-center gap-3 pb-6 border-b border-gray-200">
            <div className="w-24 h-24 bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] rounded-full flex items-center justify-center text-white text-3xl font-bold">
              {name.split(' ').map(n => n[0]).join('')}
            </div>
            <button
              type="button"
              className="text-sm text-[var(--color-agricultural-green)] font-semibold hover:underline"
            >
              Cambiar foto (simulado)
            </button>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Nombre completo *
            </label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Teléfono *
            </label>
            <div className="relative">
              <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Correo electrónico
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Ubicación
            </label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Ciudad, Departamento"
                className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Biografía
            </label>
            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Cuéntanos sobre ti..."
              rows={4}
              maxLength={200}
              className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors resize-none"
            />
            <p className="text-xs text-gray-500 mt-1">{bio.length}/200 caracteres</p>
          </div>

          {/* Role info (read-only) */}
          <div className="bg-gray-50 rounded-xl p-4">
            <div className="flex items-center gap-2 text-sm text-gray-600">
              <Building className="w-4 h-4" />
              <span className="font-semibold">Rol:</span>
              <span>{userProfile.role}</span>
            </div>
            <p className="text-xs text-gray-500 mt-2">
              Cambia tu rol desde tu perfil usando el botón "Cambiar Rol"
            </p>
          </div>

          {/* Actions */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              className="flex-1 px-6 py-3 border-2 border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all"
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="flex-1 px-6 py-3 bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-semibold rounded-xl hover:shadow-lg transition-all hover:scale-[1.02]"
            >
              Guardar Cambios
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
