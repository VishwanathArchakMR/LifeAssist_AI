import { Heart, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';

interface FirstAidListProps {
  steps: string[];
}

export default function FirstAidList({ steps }: FirstAidListProps) {
  const [expanded, setExpanded] = useState(false);

  if (!steps.length) return null;

  const visibleSteps = expanded ? steps : steps.slice(0, 3);

  return (
    <div className="w-full rounded-xl bg-white/5 border border-white/10 overflow-hidden">
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between px-4 py-3 hover:bg-white/5 transition-colors"
      >
        <div className="flex items-center gap-2">
          <Heart className="w-4 h-4 text-rose-400" />
          <span className="text-sm font-semibold text-gray-200">First Aid Steps</span>
          <span className="text-xs text-gray-500">({steps.length})</span>
        </div>
        {expanded ? (
          <ChevronUp className="w-4 h-4 text-gray-500" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-500" />
        )}
      </button>
      <div className="px-4 pb-3 space-y-2">
        {visibleSteps.map((step, i) => (
          <div key={i} className="flex items-start gap-3">
            <span className="flex-shrink-0 w-5 h-5 rounded-full bg-rose-500/15 text-rose-400 text-[10px] font-bold flex items-center justify-center mt-0.5">
              {i + 1}
            </span>
            <p className="text-sm text-gray-400 leading-relaxed">{step}</p>
          </div>
        ))}
      </div>
      {steps.length > 3 && (
        <button
          onClick={() => setExpanded(!expanded)}
          className="w-full py-2 text-xs font-semibold text-gray-500 hover:text-gray-300 border-t border-white/5 transition-colors"
        >
          {expanded ? 'Show less' : `Show all ${steps.length} steps`}
        </button>
      )}
    </div>
  );
}
