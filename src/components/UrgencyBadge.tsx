interface UrgencyBadgeProps {
  severity: 'critical' | 'high' | 'moderate' | 'low';
  riskScore: number;
}

const severityConfig = {
  critical: {
    bg: 'bg-red-500/20',
    border: 'border-red-500/50',
    text: 'text-red-400',
    label: 'CRITICAL',
    glow: 'shadow-[0_0_15px_rgba(239,68,68,0.3)]',
  },
  high: {
    bg: 'bg-orange-500/20',
    border: 'border-orange-500/50',
    text: 'text-orange-400',
    label: 'HIGH',
    glow: 'shadow-[0_0_12px_rgba(249,115,22,0.25)]',
  },
  moderate: {
    bg: 'bg-yellow-500/20',
    border: 'border-yellow-500/50',
    text: 'text-yellow-400',
    label: 'MODERATE',
    glow: '',
  },
  low: {
    bg: 'bg-green-500/20',
    border: 'border-green-500/50',
    text: 'text-green-400',
    label: 'LOW',
    glow: '',
  },
};

export default function UrgencyBadge({ severity, riskScore }: UrgencyBadgeProps) {
  const config = severityConfig[severity];

  return (
    <div className={`inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full ${config.bg} ${config.border} ${config.glow}`}>
      <span className={`text-xs font-bold tracking-widest ${config.text}`}>{config.label}</span>
      <div className="w-px h-4 bg-white/10" />
      <div className="flex items-center gap-1.5">
        <div className="w-16 h-1.5 rounded-full bg-white/10 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-700 ${
              severity === 'critical'
                ? 'bg-red-500'
                : severity === 'high'
                  ? 'bg-orange-500'
                  : severity === 'moderate'
                    ? 'bg-yellow-500'
                    : 'bg-green-500'
            }`}
            style={{ width: `${riskScore}%` }}
          />
        </div>
        <span className={`text-xs font-mono font-bold ${config.text}`}>{riskScore}</span>
      </div>
    </div>
  );
}
