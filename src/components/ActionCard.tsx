import { Phone, Pill, Armchair, Wind, Shield, AlertTriangle, ArrowUp, Heart, Users, type LucideIcon } from 'lucide-react';
import type { TriageAction } from '../data/mockTriageResponse';

const iconMap: Record<string, LucideIcon> = {
  phone: Phone,
  pill: Pill,
  armchair: Armchair,
  wind: Wind,
  shield: Shield,
  'alert-triangle': AlertTriangle,
  'arrow-up': ArrowUp,
  heart: Heart,
  users: Users,
};

interface ActionCardProps {
  action: TriageAction;
  index: number;
}

export default function ActionCard({ action, index }: ActionCardProps) {
  const Icon = iconMap[action.icon] || AlertTriangle;

  return (
    <div
      className={`
        relative flex items-start gap-3.5 p-4 rounded-xl
        transition-all duration-200 hover:scale-[1.02] active:scale-[0.98]
        ${action.urgent
          ? 'bg-red-500/10 border border-red-500/30 shadow-[0_0_20px_rgba(239,68,68,0.1)]'
          : 'bg-white/5 border border-white/10'
        }
      `}
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {action.urgent && (
        <div className="absolute top-2 right-2 w-2 h-2 rounded-full bg-red-500 animate-pulse" />
      )}
      <div
        className={`
          flex-shrink-0 w-10 h-10 rounded-lg flex items-center justify-center
          ${action.urgent ? 'bg-red-500/20' : 'bg-white/10'}
        `}
      >
        <Icon className={`w-5 h-5 ${action.urgent ? 'text-red-400' : 'text-gray-400'}`} />
      </div>
      <div className="flex-1 min-w-0">
        <h4 className={`font-bold text-sm ${action.urgent ? 'text-red-300' : 'text-gray-200'}`}>
          {action.title}
        </h4>
        <p className="text-xs text-gray-400 mt-0.5 leading-relaxed">{action.description}</p>
      </div>
      <span
        className={`
          flex-shrink-0 text-[10px] font-bold tracking-wider px-2 py-0.5 rounded
          ${action.urgent ? 'bg-red-500/20 text-red-400' : 'bg-white/5 text-gray-500'}
        `}
      >
        #{index + 1}
      </span>
    </div>
  );
}
