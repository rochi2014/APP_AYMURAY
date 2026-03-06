import { LucideIcon } from 'lucide-react';

interface QuickActionButtonProps {
  icon: LucideIcon;
  label: string;
  onClick: () => void;
  color?: 'green' | 'yellow' | 'blue' | 'orange';
}

export function QuickActionButton({ icon: Icon, label, onClick, color = 'green' }: QuickActionButtonProps) {
  const colorClasses = {
    green: 'bg-[var(--color-agricultural-green)] hover:bg-[#3d6626]',
    yellow: 'bg-[var(--color-harvest-yellow)] hover:bg-[#e59516]',
    blue: 'bg-[var(--color-city-blue)] hover:bg-[#1976d2]',
    orange: 'bg-[var(--color-harvest-orange)] hover:bg-[#d67530]',
  };

  return (
    <button
      onClick={onClick}
      className={`${colorClasses[color]} text-white rounded-xl p-4 flex flex-col items-center justify-center gap-2 transition-all hover:shadow-lg active:scale-95 min-h-[100px]`}
    >
      <Icon className="w-7 h-7" />
      <span className="text-sm font-semibold text-center">{label}</span>
    </button>
  );
}
