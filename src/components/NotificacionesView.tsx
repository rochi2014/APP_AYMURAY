import { Bell, Package, TrendingUp, Users, Truck, CheckCircle, Clock, AlertTriangle, Trash2 } from 'lucide-react';

interface Notification {
  id: string;
  type: 'like' | 'comment' | 'follow' | 'publication' | 'system';
  title: string;
  description: string;
  timestamp: string;
  isRead: boolean;
  icon: string;
}

interface NotificacionesViewProps {
  onBack: () => void;
  notifications: Notification[];
  onMarkAsRead: (id: string) => void;
  onMarkAllAsRead: () => void;
  onDelete: (id: string) => void;
}

export function NotificacionesView({ 
  onBack, 
  notifications, 
  onMarkAsRead, 
  onMarkAllAsRead, 
  onDelete 
}: NotificacionesViewProps) {
  const noLeidas = notifications.filter(n => !n.isRead).length;

  const handleNotificationClick = (notification: Notification) => {
    if (!notification.isRead) {
      onMarkAsRead(notification.id);
    }
  };

  const getIconComponent = (type: string) => {
    switch (type) {
      case 'like':
        return AlertTriangle;
      case 'comment':
        return Package;
      case 'follow':
        return Users;
      case 'publication':
        return Bell;
      case 'system':
        return CheckCircle;
      default:
        return Bell;
    }
  };

  const getColorClass = (type: string) => {
    switch (type) {
      case 'like':
        return 'bg-red-100 text-red-600';
      case 'comment':
        return 'bg-blue-100 text-blue-600';
      case 'follow':
        return 'bg-purple-100 text-purple-600';
      case 'publication':
        return 'bg-green-100 text-green-600';
      case 'system':
        return 'bg-gray-100 text-gray-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  return (
    <div className="min-h-screen bg-[var(--color-background)] pb-20">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-40">
        <div className="max-w-screen-lg mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="text-gray-600 hover:text-gray-900"
            >
              ← Volver
            </button>
            <h1 className="text-xl font-bold flex-1">Notificaciones</h1>
            {noLeidas > 0 && (
              <div className="bg-[var(--color-agricultural-green)] text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
                {noLeidas}
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="max-w-screen-lg mx-auto px-4 py-6">
        {noLeidas > 0 && (
          <div className="mb-4 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Tienes {noLeidas} notificación{noLeidas !== 1 ? 'es' : ''} nueva{noLeidas !== 1 ? 's' : ''}
            </p>
            <button 
              onClick={onMarkAllAsRead}
              className="text-sm text-[var(--color-agricultural-green)] font-semibold hover:underline"
            >
              Marcar todas como leídas
            </button>
          </div>
        )}

        {/* Lista de notificaciones */}
        {notifications.length > 0 ? (
          <div className="space-y-3">
            {notifications.map((notificacion) => {
              const Icon = getIconComponent(notificacion.type);
              const colorClass = getColorClass(notificacion.type);

              return (
                <div
                  key={notificacion.id}
                  onClick={() => handleNotificationClick(notificacion)}
                  className={`bg-white rounded-xl p-4 shadow-sm border transition-all cursor-pointer hover:shadow-md ${
                    notificacion.isRead 
                      ? 'border-gray-100' 
                      : 'border-[var(--color-agricultural-green)] border-l-4'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className={`${colorClass} rounded-lg p-2.5 flex-shrink-0`}>
                      {notificacion.icon ? (
                        <span className="text-xl">{notificacion.icon}</span>
                      ) : (
                        <Icon className="w-5 h-5" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <h3 className={`font-semibold text-gray-900 ${!notificacion.isRead ? 'font-bold' : ''}`}>
                          {notificacion.title}
                        </h3>
                        {!notificacion.isRead && (
                          <div className="w-2 h-2 bg-[var(--color-agricultural-green)] rounded-full flex-shrink-0 mt-1.5"></div>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 mb-2 line-clamp-2">
                        {notificacion.description}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-400">{notificacion.timestamp}</p>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            onDelete(notificacion.id);
                          }}
                          className="text-red-500 hover:text-red-700 transition-colors p-1"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-gray-400 mb-3">
              <Bell className="w-16 h-16 mx-auto" />
            </div>
            <p className="text-gray-600 font-semibold">No tienes notificaciones</p>
            <p className="text-sm text-gray-400 mt-1">Te avisaremos cuando haya novedades</p>
          </div>
        )}
      </div>
    </div>
  );
}
