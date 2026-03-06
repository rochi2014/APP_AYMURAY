import { AlertTriangle, Info, CheckCircle, XCircle, LucideIcon } from 'lucide-react';

interface AlertCardProps {
  tipo: 'warning' | 'info' | 'success' | 'error';
  titulo: string;
  mensaje: string;
  accion?: {
    label: string;
    onClick: () => void;
  };
}

export function AlertCard({ tipo, titulo, mensaje, accion }: AlertCardProps) {
  const configs: Record<string, { icon: LucideIcon; bgColor: string; iconColor: string; borderColor: string }> = {
    warning: { 
      icon: AlertTriangle, 
      bgColor: 'bg-orange-50', 
      iconColor: 'text-orange-600',
      borderColor: 'border-orange-200'
    },
    info: { 
      icon: Info, 
      bgColor: 'bg-blue-50', 
      iconColor: 'text-blue-600',
      borderColor: 'border-blue-200'
    },
    success: { 
      icon: CheckCircle, 
      bgColor: 'bg-green-50', 
      iconColor: 'text-green-600',
      borderColor: 'border-green-200'
    },
    error: { 
      icon: XCircle, 
      bgColor: 'bg-red-50', 
      iconColor: 'text-red-600',
      borderColor: 'border-red-200'
    },
  };

  const config = configs[tipo];
  const Icon = config.icon;

  return (
    <div className={`${config.bgColor} ${config.borderColor} border rounded-xl p-4`}>
      <div className="flex items-start gap-3">
        <div className={`${config.iconColor} mt-0.5`}>
          <Icon className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h4 className="font-semibold text-gray-900 mb-1">{titulo}</h4>
          <p className="text-sm text-gray-600 mb-3">{mensaje}</p>
          {accion && (
            <button
              onClick={accion.onClick}
              className={`text-sm font-semibold ${config.iconColor} hover:underline`}
            >
              {accion.label} →
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
