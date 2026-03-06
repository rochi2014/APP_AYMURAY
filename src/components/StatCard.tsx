import { LucideIcon } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon: LucideIcon;
  color?: 'green' | 'yellow' | 'blue' | 'orange' | 'teal';
  trend?: {
    value: string;
    isPositive: boolean;
  };
}

export function StatCard({ title, value, subtitle, icon: Icon, color = 'green', trend }: StatCardProps) {
  const colorClasses = {
    green: 'bg-[var(--color-agricultural-green)]',
    yellow: 'bg-[var(--color-harvest-yellow)]',
    blue: 'bg-[var(--color-city-blue)]',
    orange: 'bg-[var(--color-harvest-orange)]',
    teal: 'bg-[var(--color-trust-teal)]',
  };

  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100">
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1">
          <p className="text-sm text-gray-500 mb-1">{title}</p>
          <p className="text-2xl font-bold text-gray-900">{value}</p>
          {subtitle && (
            <p className="text-xs text-gray-400 mt-1">{subtitle}</p>
          )}
        </div>
        <div className={`${colorClasses[color]} rounded-lg p-2.5`}>
          <Icon className="w-5 h-5 text-white" />
        </div>
      </div>
      {trend && (
        <div className={`flex items-center text-xs ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
          <span>{trend.isPositive ? '↑' : '↓'} {trend.value}</span>
          <span className="text-gray-400 ml-1">vs mes anterior</span>
        </div>
      )}
    </div>
  );
}
