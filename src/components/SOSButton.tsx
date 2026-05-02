import { useState, useEffect } from 'react';
import { AlertTriangle, Mic, MicOff } from 'lucide-react';

interface SOSButtonProps {
  isListening: boolean;
  onToggle: () => void;
  onSOS: () => void;
  loading: boolean;
}

export default function SOSButton({ isListening, onToggle, onSOS, loading }: SOSButtonProps) {
  const [pulse, setPulse] = useState(false);

  useEffect(() => {
    if (!isListening) {
      setPulse(false);
      return;
    }
    const interval = setInterval(() => setPulse((p) => !p), 800);
    return () => clearInterval(interval);
  }, [isListening]);

  return (
    <div className="flex flex-col items-center gap-4">
      {/* SOS Button */}
      <button
        onClick={onSOS}
        disabled={loading}
        className={`
          relative w-36 h-36 rounded-full flex items-center justify-center
          bg-gradient-to-br from-red-600 to-red-800
          shadow-[0_0_40px_rgba(220,38,38,0.5)]
          active:scale-95 transition-transform duration-150
          disabled:opacity-60 disabled:cursor-not-allowed
          border-4 border-red-400/30
        `}
      >
        <div className="absolute inset-0 rounded-full bg-red-500/20 animate-ping" style={{ animationDuration: '1.5s' }} />
        <div className="relative flex flex-col items-center gap-1">
          <AlertTriangle className="w-10 h-10 text-white" strokeWidth={2.5} />
          <span className="text-white font-black text-2xl tracking-wider">SOS</span>
        </div>
      </button>

      {/* Mic Toggle */}
      <button
        onClick={onToggle}
        className={`
          flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold
          transition-all duration-200
          ${isListening
            ? 'bg-red-500/20 text-red-300 border border-red-500/40 shadow-[0_0_20px_rgba(239,68,68,0.3)]'
            : 'bg-white/10 text-gray-300 border border-white/10 hover:bg-white/15'
          }
        `}
      >
        {isListening ? (
          <>
            <MicOff className="w-4 h-4" />
            <span>Stop Listening</span>
            {pulse && <span className="w-2 h-2 rounded-full bg-red-400 animate-pulse" />}
          </>
        ) : (
          <>
            <Mic className="w-4 h-4" />
            <span>Voice Input</span>
          </>
        )}
      </button>
    </div>
  );
}
