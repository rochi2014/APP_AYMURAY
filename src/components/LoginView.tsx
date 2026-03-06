import { useState } from 'react';
import { Eye, EyeOff, Phone, Lock, User } from 'lucide-react';
import logoAymur from "figma:asset/5e2a1738c4353c542512f013a99c12f1b8c63c78.png";

interface LoginViewProps {
  onLogin: (role: string) => void;
}

type UserRole = 'productor' | 'consumidor' | 'proveedor' | 'colaborador' | 'transportador' | 'centro-acopio' | 'asociacion';

export function LoginView({ onLogin }: LoginViewProps) {
  const [showPassword, setShowPassword] = useState(false);
  const [loginMethod, setLoginMethod] = useState<'phone' | 'user'>('phone');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showRoleSelection, setShowRoleSelection] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [showRegister, setShowRegister] = useState(false);
  const [recoveryPhone, setRecoveryPhone] = useState('');
  const [recoveryCode, setRecoveryCode] = useState('');
  const [codeSent, setCodeSent] = useState(false);
  
  // Estados para WhatsApp login
  const [showWhatsAppLogin, setShowWhatsAppLogin] = useState(false);
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [showVerificationCode, setShowVerificationCode] = useState(false);
  const [verificationCode, setVerificationCode] = useState('');
  
  // Estados para Google login
  const [showGoogleLogin, setShowGoogleLogin] = useState(false);
  const [googleAccounts, setGoogleAccounts] = useState([
    { email: 'juan.rodriguez@gmail.com', name: 'Juan Rodríguez', avatar: 'JR' },
    { email: 'maria.gonzalez@gmail.com', name: 'María González', avatar: 'MG' },
    { email: 'carlos.mendez@gmail.com', name: 'Carlos Méndez', avatar: 'CM' },
  ]);
  
  // Estados para recuperación de contraseña
  const [recoveryMethod, setRecoveryMethod] = useState<'phone' | 'email'>('phone');
  const [recoveryEmail, setRecoveryEmail] = useState('');
  
  // Estados para registro
  const [registerName, setRegisterName] = useState('');
  const [registerPhone, setRegisterPhone] = useState('');
  const [registerEmail, setRegisterEmail] = useState('');
  const [registerPassword, setRegisterPassword] = useState('');
  const [registerConfirmPassword, setRegisterConfirmPassword] = useState('');
  const [registerRole, setRegisterRole] = useState<UserRole | ''>('');
  const [showRegisterPassword, setShowRegisterPassword] = useState(false);
  const [acceptTerms, setAcceptTerms] = useState(false);

  const roles: { id: UserRole; label: string; emoji: string; description: string }[] = [
    { id: 'productor', label: 'Productor', emoji: '🌾', description: 'Cultivo y vendo mis productos' },
    { id: 'consumidor', label: 'Consumidor', emoji: '🛒', description: 'Compro productos frescos' },
    { id: 'proveedor', label: 'Proveedor de Insumos', emoji: '🛠️', description: 'Vendo insumos agrícolas' },
    { id: 'colaborador', label: 'Colaborador Agrícola', emoji: '👷', description: 'Ofrezco mano de obra' },
    { id: 'transportador', label: 'Transportador', emoji: '🚚', description: 'Ofrezco servicios de logística' },
    { id: 'centro-acopio', label: 'Centro de Acopio', emoji: '🏢', description: 'Recibo y distribuyo productos' },
    { id: 'asociacion', label: 'Asociación', emoji: '🤝', description: 'Represento grupo de productores' },
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowRoleSelection(true);
  };

  const handleGoogleLogin = () => {
    console.log('Abriendo selector de cuentas de Google...');
    setShowGoogleLogin(true);
  };

  const handleSelectGoogleAccount = (account: typeof googleAccounts[0]) => {
    console.log('Iniciando sesión con cuenta de Google:', account.email);
    // Simular autenticación exitosa
    setShowGoogleLogin(false);
    // Mostrar selector de rol (en producción verificaría si ya tiene rol asignado)
    setShowRoleSelection(true);
  };

  const handleWhatsAppLogin = () => {
    console.log('Iniciando autenticación con WhatsApp...');
    setShowWhatsAppLogin(true);
  };

  const handleWhatsAppVerification = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!whatsappPhone || whatsappPhone.length < 10) {
      alert('Por favor ingresa un número de teléfono válido');
      return;
    }

    console.log('Enviando código de verificación por WhatsApp a:', whatsappPhone);
    setShowVerificationCode(true);
    
    // Simular envío de código
    setTimeout(() => {
      alert(`✅ Código enviado por WhatsApp a +57 ${whatsappPhone}\n\n📱 Código de verificación: 123456\n\nEste código expira en 5 minutos.`);
    }, 500);
  };

  const handleVerifyWhatsAppCode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (verificationCode !== '123456') {
      alert('❌ Código incorrecto\n\nIntenta con: 123456');
      return;
    }
    
    console.log('✅ Código verificado correctamente');
    // Autenticación exitosa, mostrar selector de rol
    setShowWhatsAppLogin(false);
    setShowVerificationCode(false);
    setWhatsappPhone('');
    setVerificationCode('');
    setShowRoleSelection(true);
  };

  const handleRoleSelect = (roleId: UserRole) => {
    console.log('Rol seleccionado:', roleId);
    onLogin(roleId);
  };

  const handleSendRecoveryCode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (recoveryMethod === 'phone' && !recoveryPhone) {
      alert('Por favor ingresa tu número de teléfono');
      return;
    }
    
    if (recoveryMethod === 'email' && !recoveryEmail) {
      alert('Por favor ingresa tu correo electrónico');
      return;
    }
    
    const contact = recoveryMethod === 'phone' ? recoveryPhone : recoveryEmail;
    console.log(`Enviando código de recuperación por ${recoveryMethod} a:`, contact);
    
    setTimeout(() => {
      alert(`✅ Código de verificación enviado\n\n${recoveryMethod === 'phone' ? '📱 SMS' : '📧 Email'} enviado a: ${contact}\n\nCódigo: 123456`);
      setCodeSent(true);
    }, 500);
  };

  const handleVerifyRecoveryCode = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (recoveryCode !== '123456') {
      alert('❌ Código incorrecto\n\nIntenta con: 123456');
      return;
    }
    
    alert('✅ Código verificado\n\nAhora puedes crear una nueva contraseña.');
    // Aquí se mostraría un formulario para crear nueva contraseña
    // Por ahora solo reseteamos al login
    setShowForgotPassword(false);
    setCodeSent(false);
    setRecoveryPhone('');
    setRecoveryEmail('');
    setRecoveryCode('');
    setRecoveryMethod('phone');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (registerPassword !== registerConfirmPassword) {
      alert('Las contraseñas no coinciden');
      return;
    }
    
    if (!registerRole) {
      alert('Debes seleccionar un rol');
      return;
    }
    
    if (!acceptTerms) {
      alert('Debes aceptar los términos y condiciones');
      return;
    }
    
    console.log('Registrando usuario:', { registerName, registerPhone, registerEmail, registerRole });
    // En producción, aquí se crearía la cuenta y se iniciaría sesión directamente con el rol seleccionado
    onLogin(registerRole);
  };

  // Pantalla de Selección de Cuenta de Google
  if (showGoogleLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Ingresar con Google</h1>
              <p className="text-white/90 text-sm">Selecciona una cuenta de Google</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <div className="space-y-3">
                {googleAccounts.map((account) => (
                  <button
                    key={account.email}
                    onClick={() => handleSelectGoogleAccount(account)}
                    className="w-full bg-white border-2 border-gray-200 rounded-xl p-4 hover:bg-gray-50 hover:border-blue-300 transition-all text-left"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-blue-600 rounded-full flex items-center justify-center text-white font-bold text-lg">
                        {account.avatar}
                      </div>
                      <div className="flex-1">
                        <div className="font-bold text-gray-900">{account.name}</div>
                        <div className="text-sm text-gray-600">{account.email}</div>
                      </div>
                      <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </div>
                  </button>
                ))}

                <button className="w-full bg-gray-50 border-2 border-dashed border-gray-300 rounded-xl p-4 hover:bg-gray-100 transition-all text-center text-gray-600 font-semibold">
                  <div className="flex items-center justify-center gap-2">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Usar otra cuenta
                  </div>
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowGoogleLogin(false)}
              className="w-full text-white/90 hover:text-white font-semibold py-3 text-center"
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de Verificación WhatsApp
  if (showWhatsAppLogin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Ingresar con WhatsApp</h1>
              <p className="text-white/90 text-sm">
                {showVerificationCode 
                  ? 'Ingresa el código que enviamos a tu WhatsApp'
                  : 'Te enviaremos un código de verificación'}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              {!showVerificationCode ? (
                <form onSubmit={handleWhatsAppVerification} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Número de WhatsApp
                    </label>
                    <div className="relative">
                      <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <div className="absolute left-11 top-1/2 -translate-y-1/2 text-gray-600 font-semibold">
                        +57
                      </div>
                      <input
                        type="tel"
                        value={whatsappPhone}
                        onChange={(e) => setWhatsappPhone(e.target.value)}
                        placeholder="300 123 4567"
                        className="w-full pl-20 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                        required
                        maxLength={10}
                      />
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Recibirás un código de 6 dígitos por WhatsApp
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#25D366] text-white font-bold py-3.5 rounded-xl hover:bg-[#20BA5A] hover:shadow-lg transition-all flex items-center justify-center gap-2"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                    </svg>
                    Enviar Código
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyWhatsAppCode} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Código de verificación
                    </label>
                    <input
                      type="text"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      placeholder="123456"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors text-center text-2xl tracking-widest font-bold"
                      maxLength={6}
                      required
                    />
                    <p className="text-xs text-gray-500 mt-2 text-center">
                      Código enviado a +57 {whatsappPhone}
                    </p>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all"
                  >
                    Verificar Código
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setShowVerificationCode(false);
                      setVerificationCode('');
                      alert('Código reenviado a tu WhatsApp');
                    }}
                    className="w-full text-[var(--color-agricultural-green)] font-semibold py-2 hover:underline"
                  >
                    Reenviar código
                  </button>
                </form>
              )}
            </div>

            <button
              onClick={() => {
                setShowWhatsAppLogin(false);
                setShowVerificationCode(false);
                setWhatsappPhone('');
                setVerificationCode('');
              }}
              className="w-full text-white/90 hover:text-white font-semibold py-3 text-center"
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de Recuperación de Contraseña
  if (showForgotPassword) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Recuperar Contraseña</h1>
              <p className="text-white/90 text-sm">
                {codeSent 
                  ? 'Ingresa el código de verificación'
                  : 'Elige cómo quieres recibir el código'}
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              {!codeSent ? (
                <form onSubmit={handleSendRecoveryCode} className="space-y-4">
                  {/* Selector de método */}
                  <div className="flex gap-2 mb-4 bg-gray-100 p-1 rounded-lg">
                    <button
                      type="button"
                      onClick={() => setRecoveryMethod('phone')}
                      className={`flex-1 py-2.5 rounded-lg font-semibold transition-all ${
                        recoveryMethod === 'phone'
                          ? 'bg-white text-[var(--color-agricultural-green)] shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      📱 SMS
                    </button>
                    <button
                      type="button"
                      onClick={() => setRecoveryMethod('email')}
                      className={`flex-1 py-2.5 rounded-lg font-semibold transition-all ${
                        recoveryMethod === 'email'
                          ? 'bg-white text-[var(--color-agricultural-green)] shadow-sm'
                          : 'text-gray-600 hover:text-gray-900'
                      }`}
                    >
                      📧 Email
                    </button>
                  </div>

                  {recoveryMethod === 'phone' ? (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Número de teléfono
                      </label>
                      <div className="relative">
                        <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                        <input
                          type="tel"
                          value={recoveryPhone}
                          onChange={(e) => setRecoveryPhone(e.target.value)}
                          placeholder="300 123 4567"
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                          required
                        />
                      </div>
                    </div>
                  ) : (
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Correo electrónico
                      </label>
                      <div className="relative">
                        <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                        <input
                          type="email"
                          value={recoveryEmail}
                          onChange={(e) => setRecoveryEmail(e.target.value)}
                          placeholder="correo@ejemplo.com"
                          className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                          required
                        />
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Enviar Código
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyRecoveryCode} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Código de verificación
                    </label>
                    <input
                      type="text"
                      value={recoveryCode}
                      onChange={(e) => setRecoveryCode(e.target.value)}
                      placeholder="123456"
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors text-center text-2xl tracking-widest font-bold"
                      maxLength={6}
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                  >
                    Verificar Código
                  </button>

                  <button
                    type="button"
                    onClick={() => setCodeSent(false)}
                    className="w-full text-[var(--color-agricultural-green)] font-semibold py-2 hover:underline"
                  >
                    Enviar código nuevamente
                  </button>
                </form>
              )}
            </div>

            <button
              onClick={() => {
                setShowForgotPassword(false);
                setCodeSent(false);
                setRecoveryPhone('');
                setRecoveryEmail('');
                setRecoveryCode('');
                setRecoveryMethod('phone');
              }}
              className="w-full text-white/90 hover:text-white font-semibold py-3 text-center"
            >
              ← Volver al inicio de sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Pantalla de Registro
  if (showRegister) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            <div className="text-center mb-8">
              <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">Crear Cuenta</h1>
              <p className="text-white/90 text-sm">Únete a la red agrícola digital</p>
            </div>

            <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Nombre completo
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={registerName}
                      onChange={(e) => setRegisterName(e.target.value)}
                      placeholder="Juan Rodríguez"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Número de teléfono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={registerPhone}
                      onChange={(e) => setRegisterPhone(e.target.value)}
                      placeholder="300 123 4567"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Correo electrónico (opcional)
                  </label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <input
                      type="email"
                      value={registerEmail}
                      onChange={(e) => setRegisterEmail(e.target.value)}
                      placeholder="correo@ejemplo.com"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Tu rol *
                  </label>
                  <div className="relative">
                    <svg className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                    <select
                      value={registerRole}
                      onChange={(e) => setRegisterRole(e.target.value as UserRole)}
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors appearance-none bg-white cursor-pointer"
                      required
                    >
                      <option value="">Selecciona tu rol</option>
                      {roles.map((role) => (
                        <option key={role.id} value={role.id}>
                          {role.emoji} {role.label}
                        </option>
                      ))}
                    </select>
                    <svg className="absolute right-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </div>
                  {registerRole && (
                    <p className="text-xs text-gray-600 mt-2 pl-11">
                      {roles.find(r => r.id === registerRole)?.description}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showRegisterPassword ? 'text' : 'password'}
                      value={registerPassword}
                      onChange={(e) => setRegisterPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      onClick={() => setShowRegisterPassword(!showRegisterPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                    >
                      {showRegisterPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Confirmar contraseña
                  </label>
                  <div className="relative">
                    <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type={showRegisterPassword ? 'text' : 'password'}
                      value={registerConfirmPassword}
                      onChange={(e) => setRegisterConfirmPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                      minLength={6}
                    />
                  </div>
                </div>

                <div className="flex items-start gap-2">
                  <input
                    type="checkbox"
                    id="terms"
                    checked={acceptTerms}
                    onChange={(e) => setAcceptTerms(e.target.checked)}
                    className="w-5 h-5 mt-0.5 accent-[var(--color-agricultural-green)]"
                  />
                  <label htmlFor="terms" className="text-sm text-gray-600">
                    Acepto los{' '}
                    <button type="button" className="text-[var(--color-agricultural-green)] font-semibold hover:underline">
                      Términos y Condiciones
                    </button>
                    {' '}y la{' '}
                    <button type="button" className="text-[var(--color-agricultural-green)] font-semibold hover:underline">
                      Política de Privacidad
                    </button>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
                >
                  Crear Cuenta
                </button>
              </form>

              <div className="relative my-6">
                <div className="absolute inset-0 flex items-center">
                  <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-sm">
                  <span className="px-4 bg-white text-gray-500">o regístrate con</span>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-all hover:shadow-md"
                >
                  <svg className="w-5 h-5" viewBox="0 0 24 24">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Google
                </button>
                
                <button
                  type="button"
                  onClick={handleWhatsAppLogin}
                  className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-semibold py-3 rounded-xl hover:bg-[#20BA5A] transition-all hover:shadow-md"
                >
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                  </svg>
                  WhatsApp
                </button>
              </div>
            </div>

            <button
              onClick={() => setShowRegister(false)}
              className="w-full text-white/90 hover:text-white font-semibold py-3 text-center"
            >
              ← Ya tengo cuenta, iniciar sesión
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showRoleSelection) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
        <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
          <div className="w-full max-w-md">
            {/* Logo y título */}
            <div className="text-center mb-8">
              <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
              <h1 className="text-3xl font-bold text-white mb-2">¡Bienvenido a AymurAI!</h1>
              <p className="text-white/90 text-sm">Selecciona tu perfil para continuar</p>
            </div>

            {/* Selección de roles */}
            <div className="space-y-3">
              {roles.map((role) => (
                <button
                  key={role.id}
                  onClick={() => handleRoleSelect(role.id)}
                  className="w-full bg-white rounded-xl p-4 hover:shadow-lg transition-all hover:scale-[1.02] text-left"
                >
                  <div className="flex items-center gap-4">
                    <div className="text-4xl">{role.emoji}</div>
                    <div className="flex-1">
                      <h3 className="font-bold text-gray-900 mb-1">{role.label}</h3>
                      <p className="text-sm text-gray-600">{role.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            <button
              onClick={() => setShowRoleSelection(false)}
              className="w-full mt-6 text-white/90 hover:text-white font-semibold py-3 text-center"
            >
              ← Volver
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] flex flex-col">
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Logo y mensaje de bienvenida */}
          <div className="text-center mb-8">
            <img src={logoAymur} alt="AymurAI" className="w-24 h-24 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-white mb-2">AymurAI</h1>
            <p className="text-white/90 text-sm">La cosecha del campo a la ciudad está lista</p>
          </div>

          {/* Card de login */}
          <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">Iniciar Sesión</h2>

            {/* Selector de método de login */}
            <div className="flex gap-2 mb-6 bg-gray-100 p-1 rounded-lg">
              <button
                onClick={() => setLoginMethod('phone')}
                className={`flex-1 py-2.5 rounded-lg font-semibold transition-all ${
                  loginMethod === 'phone'
                    ? 'bg-white text-[var(--color-agricultural-green)] shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                📱 Teléfono
              </button>
              <button
                onClick={() => setLoginMethod('user')}
                className={`flex-1 py-2.5 rounded-lg font-semibold transition-all ${
                  loginMethod === 'user'
                    ? 'bg-white text-[var(--color-agricultural-green)] shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                👤 Usuario
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Input de teléfono o usuario */}
              {loginMethod === 'phone' ? (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Número de teléfono
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="tel"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="300 123 4567"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                    />
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Usuario
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      placeholder="Tu nombre de usuario"
                      className="w-full pl-11 pr-4 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                      required
                    />
                  </div>
                </div>
              )}

              {/* Input de contraseña */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  Contraseña
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full pl-11 pr-12 py-3 border-2 border-gray-200 rounded-xl focus:outline-none focus:border-[var(--color-agricultural-green)] transition-colors"
                    required
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              {/* Recordar y olvidé contraseña */}
              <div className="flex items-center justify-between text-sm">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    className="w-4 h-4 accent-[var(--color-agricultural-green)]"
                  />
                  <span className="text-gray-600">Recordarme</span>
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-[var(--color-agricultural-green)] font-semibold hover:underline"
                >
                  ¿Olvidaste tu contraseña?
                </button>
              </div>

              {/* Botón de inicio de sesión */}
              <button
                type="submit"
                className="w-full bg-gradient-to-r from-[var(--color-agricultural-green)] to-[var(--color-trust-teal)] text-white font-bold py-3.5 rounded-xl hover:shadow-lg transition-all hover:scale-[1.02] active:scale-[0.98]"
              >
                Ingresar
              </button>
            </form>

            {/* Divider */}
            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-200"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">o continúa con</span>
              </div>
            </div>

            {/* Métodos alternativos */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={handleGoogleLogin}
                className="w-full flex items-center justify-center gap-3 bg-white border-2 border-gray-200 text-gray-700 font-semibold py-3 rounded-xl hover:bg-gray-50 transition-all hover:shadow-md"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24">
                  <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                  <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                  <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                  <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                </svg>
                Google
              </button>
              
              <button
                type="button"
                onClick={handleWhatsAppLogin}
                className="w-full flex items-center justify-center gap-3 bg-[#25D366] text-white font-semibold py-3 rounded-xl hover:bg-[#20BA5A] transition-all hover:shadow-md"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                WhatsApp
              </button>
            </div>
          </div>

          {/* Registro */}
          <div className="text-center">
            <p className="text-white/90 text-sm">
              ¿No tienes cuenta?{' '}
              <button
                type="button"
                onClick={() => setShowRegister(true)}
                className="font-bold text-white hover:underline"
              >
                Regístrate gratis
              </button>
            </p>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-white/80 text-xs pb-6 px-4">
        <p>Al ingresar aceptas nuestros Términos y Condiciones</p>
        <p className="mt-1">y Política de Privacidad</p>
      </div>
    </div>
  );
}