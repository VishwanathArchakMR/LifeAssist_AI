import { useState, useCallback, useRef } from 'react';
import { Heart, Activity, Wind, Car, Droplets, Loader2, Volume2, ShieldAlert } from 'lucide-react';
import SOSButton from '../components/SOSButton';
import ChatInput from '../components/ChatInput';
import ActionCard from '../components/ActionCard';
import UrgencyBadge from '../components/UrgencyBadge';
import TranscriptPanel from '../components/TranscriptPanel';
import FirstAidList from '../components/FirstAidList';
import { sendTriageRequest, type TriageRequest } from '../services/triageService';
import type { TriageResponse } from '../data/mockTriageResponse';

type LoadingState = 'idle' | 'listening' | 'analyzing' | 'preparing' | null;

const quickOptions = [
  { id: 'chest-pain', label: 'Chest Pain', icon: Heart, color: 'text-red-400 border-red-500/30 bg-red-500/10 hover:bg-red-500/20' },
  { id: 'breathing-problem', label: 'Breathing Problem', icon: Wind, color: 'text-orange-400 border-orange-500/30 bg-orange-500/10 hover:bg-orange-500/20' },
  { id: 'injury-accident', label: 'Injury / Accident', icon: Car, color: 'text-amber-400 border-amber-500/30 bg-amber-500/10 hover:bg-amber-500/20' },
  { id: 'bleeding', label: 'Bleeding', icon: Droplets, color: 'text-rose-400 border-rose-500/30 bg-rose-500/10 hover:bg-rose-500/20' },
];

const loadingMessages: Record<string, string> = {
  listening: 'Listening to your emergency...',
  analyzing: 'Analyzing the situation...',
  preparing: 'Preparing emergency actions...',
};

export default function Home() {
  const [isListening, setIsListening] = useState(false);
  const [loadingState, setLoadingState] = useState<LoadingState>(null);
  const [transcript, setTranscript] = useState('');
  const [response, setResponse] = useState<TriageResponse | null>(null);
  const [spoken, setSpoken] = useState(false);
  const recognitionRef = useRef<SpeechRecognition | null>(null);

  const handleTriage = useCallback(async (request: TriageRequest) => {
    setLoadingState('analyzing');
    try {
      const result = await sendTriageRequest(request);
      setLoadingState('preparing');
      await new Promise((r) => setTimeout(r, 600));
      setResponse(result);
      setLoadingState(null);

      // Speak the voice text
      if (result.voiceText && !spoken) {
        setSpoken(true);
        const utterance = new SpeechSynthesisUtterance(result.voiceText);
        utterance.rate = 0.95;
        utterance.pitch = 1;
        speechSynthesis.speak(utterance);
      }
    } catch {
      setLoadingState(null);
    }
  }, [spoken]);

  const startListening = useCallback(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setTranscript('Voice input is not supported in this browser. Please type below.');
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = true;
    recognition.interimResults = true;
    recognition.lang = 'en-US';

    recognition.onresult = (event: SpeechRecognitionEvent) => {
      let finalTranscript = '';
      let interimTranscript = '';
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const result = event.results[i];
        if (result.isFinal) {
          finalTranscript += result[0].transcript;
        } else {
          interimTranscript += result[0].transcript;
        }
      }
      setTranscript(finalTranscript || interimTranscript);
    };

    recognition.onerror = () => {
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
    setTranscript('');
    setResponse(null);
    setSpoken(false);
  }, []);

  const stopListening = useCallback(() => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  }, []);

  const toggleListening = useCallback(() => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  }, [isListening, startListening, stopListening]);

  const handleSOS = useCallback(() => {
    stopListening();
    if (transcript.trim()) {
      handleTriage({
        transcript,
        typedMessage: '',
        userLocation: null,
        networkStatus: navigator.onLine ? 'online' : 'offline',
      });
    } else {
      handleTriage({
        transcript: '',
        typedMessage: 'SOS - Emergency assistance needed',
        userLocation: null,
        networkStatus: navigator.onLine ? 'online' : 'offline',
      });
    }
  }, [transcript, handleTriage, stopListening]);

  const handleQuickOption = useCallback(
    (optionId: string) => {
      stopListening();
      setTranscript(optionId.replace(/-/g, ' '));
      handleTriage({
        transcript: optionId.replace(/-/g, ' '),
        typedMessage: '',
        userLocation: null,
        networkStatus: navigator.onLine ? 'online' : 'offline',
      });
    },
    [handleTriage, stopListening]
  );

  const handleChatSend = useCallback(
    (message: string) => {
      handleTriage({
        transcript: transcript || '',
        typedMessage: message,
        userLocation: null,
        networkStatus: navigator.onLine ? 'online' : 'offline',
      });
    },
    [transcript, handleTriage]
  );

  const isLoading = loadingState !== null;

  return (
    <div className="flex flex-col min-h-screen bg-gray-950 text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-4 py-3 border-b border-white/5 bg-gray-950/90 backdrop-blur-xl sticky top-0 z-30">
        <div className="flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-red-500" />
          <span className="font-bold text-sm tracking-wide">LifeAssist_AI</span>
        </div>
        <div className="flex items-center gap-1.5">
          <Activity className="w-3.5 h-3.5 text-green-500" />
          <span className="text-[10px] font-semibold text-green-500 tracking-wider">ACTIVE</span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-20">
        <div className="max-w-lg mx-auto px-4 py-6 space-y-6">
          {/* SOS Button */}
          <div className="flex flex-col items-center">
            <SOSButton
              isListening={isListening}
              onToggle={toggleListening}
              onSOS={handleSOS}
              loading={isLoading}
            />
          </div>

          {/* Transcript */}
          <TranscriptPanel transcript={transcript} isListening={isListening} />

          {/* Quick Emergency Options */}
          {!response && !isLoading && (
            <div className="grid grid-cols-2 gap-2.5">
              {quickOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => handleQuickOption(opt.id)}
                  className={`
                    flex items-center gap-2.5 px-4 py-3 rounded-xl border text-sm font-semibold
                    transition-all duration-200 active:scale-95
                    ${opt.color}
                  `}
                >
                  <opt.icon className="w-4 h-4 flex-shrink-0" />
                  <span className="truncate">{opt.label}</span>
                </button>
              ))}
            </div>
          )}

          {/* Loading State */}
          {isLoading && (
            <div className="flex flex-col items-center gap-3 py-8">
              <Loader2 className="w-8 h-8 text-red-400 animate-spin" />
              <span className="text-sm font-semibold text-gray-400">
                {loadingMessages[loadingState || 'analyzing']}
              </span>
            </div>
          )}

          {/* Response Area */}
          {response && !isLoading && (
            <div className="space-y-4 animate-in fade-in duration-500">
              {/* Domain & Severity */}
              <div className="flex flex-col gap-2.5 p-4 rounded-xl bg-white/5 border border-white/10">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <h2 className="text-lg font-bold text-white">{response.domain}</h2>
                  <UrgencyBadge severity={response.severity} riskScore={response.riskScore} />
                </div>
                <p className="text-sm text-gray-300 font-medium">{response.summary}</p>
                <p className="text-xs text-gray-500 leading-relaxed">{response.explanation}</p>
              </div>

              {/* Voice Output */}
              {response.voiceText && (
                <button
                  onClick={() => {
                    const u = new SpeechSynthesisUtterance(response.voiceText);
                    u.rate = 0.95;
                    speechSynthesis.speak(u);
                  }}
                  className="flex items-center gap-2 w-full px-4 py-3 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-300 text-sm font-medium hover:bg-blue-500/15 transition-colors active:scale-[0.98]"
                >
                  <Volume2 className="w-4 h-4" />
                  <span>Tap to hear instructions</span>
                </button>
              )}

              {/* Top 3 Action Cards */}
              <div className="space-y-2.5">
                <h3 className="text-xs font-bold text-gray-500 tracking-widest uppercase">Top Actions</h3>
                {response.topActions.slice(0, 3).map((action, i) => (
                  <ActionCard key={action.id} action={action} index={i} />
                ))}
              </div>

              {/* First Aid */}
              <FirstAidList steps={response.firstAidSteps} />

              {/* Fallback Mode Notice */}
              {response.fallbackMode && (
                <div className="px-4 py-3 rounded-xl bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-xs font-medium">
                  Running in offline fallback mode. Connect to network for full AI assistance.
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Fixed Bottom Chat Input */}
      <div className="fixed bottom-0 left-0 right-0 z-30">
        <ChatInput onSend={handleChatSend} disabled={isLoading} />
      </div>
    </div>
  );
}
