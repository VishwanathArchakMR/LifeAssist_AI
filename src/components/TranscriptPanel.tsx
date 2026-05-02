import { Mic } from 'lucide-react';

interface TranscriptPanelProps {
  transcript: string;
  isListening: boolean;
}

export default function TranscriptPanel({ transcript, isListening }: TranscriptPanelProps) {
  if (!transcript && !isListening) return null;

  return (
    <div className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10">
      <div className="flex items-center gap-2 mb-2">
        {isListening && (
          <span className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="text-xs font-semibold text-red-400 tracking-wide">LISTENING</span>
          </span>
        )}
        {!isListening && transcript && (
          <span className="text-xs font-semibold text-gray-500 tracking-wide">TRANSCRIPT</span>
        )}
      </div>
      {isListening && !transcript && (
        <div className="flex items-center gap-2">
          <Mic className="w-4 h-4 text-red-400 animate-pulse" />
          <span className="text-sm text-gray-400 italic">Speak now...</span>
        </div>
      )}
      {transcript && (
        <p className="text-sm text-gray-300 leading-relaxed">{transcript}</p>
      )}
    </div>
  );
}
