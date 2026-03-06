import { Home, Search, Bell, Wallet, User } from 'lucide-react';

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
  userRole: 'productor' | 'consumidor' | 'proveedor' | 'colaborador' | 'transportador' | 'centro-acopio' | 'asociacion' | null;
  onLogout?: () => void;
  unreadCount?: number;
}

export function BottomNavigation({ activeTab, onTabChange, userRole, onLogout, unreadCount = 0 }: BottomNavigationProps) {
  const getFinanceLabel = () => {
    switch (userRole) {
      case 'consumidor':
        return 'Carrito';
      case 'productor':
      case 'proveedor':
        return 'Finanzas';
      default:
        return 'Pagos';
    }
  };

  const tabs = [
    { id: 'inicio', label: 'Inicio', icon: Home },
    { id: 'plaza', label: 'Plaza', icon: Search },
    { id: 'notificaciones', label: 'Alertas', icon: Bell },
    { id: 'finanzas', label: getFinanceLabel(), icon: Wallet },
    { id: 'perfil', label: 'Perfil', icon: User },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 pb-safe z-50">
      <div className="max-w-screen-lg mx-auto flex justify-around items-center h-16">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className="flex flex-col items-center justify-center flex-1 h-full transition-colors relative"
            >
              <div className="relative">
                <Icon 
                  className={`w-6 h-6 mb-1 transition-colors ${
                    isActive 
                      ? 'text-[var(--color-agricultural-green)] stroke-[2.5]' 
                      : 'text-gray-400'
                  }`}
                />
                {tab.id === 'notificaciones' && unreadCount > 0 && (
                  <div className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {unreadCount > 9 ? '9+' : unreadCount}
                  </div>
                )}
              </div>
              <span className={`text-xs ${
                isActive 
                  ? 'text-[var(--color-agricultural-green)] font-semibold' 
                  : 'text-gray-500'
              }`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}