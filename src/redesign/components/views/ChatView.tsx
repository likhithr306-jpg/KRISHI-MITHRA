import { useEffect, useRef, useState } from 'react';
import type { FormEvent } from 'react';
import { Mic, MicOff, Send, Square } from 'lucide-react';
import { LANGUAGE_OPTIONS } from '../../data/krishiData';
import type { ChatMessage, FarmerProfile, Language } from '../../types';
import { apiRequest } from '../../services/api';
import { MithraWaveGraphic } from '../AgriScenes';
import MithraMascot from '../MithraMascot';

interface ChatViewProps {
  profile: FarmerProfile;
  language: Language;
  isDemo: boolean;
}

interface SpeechRecognitionAlternativeLike {
  transcript: string;
}

interface SpeechRecognitionResultLike {
  0: SpeechRecognitionAlternativeLike;
}

interface SpeechRecognitionEventLike {
  results: ArrayLike<SpeechRecognitionResultLike>;
}

interface SpeechRecognitionInstance {
  lang: string;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionEventLike) => void) | null;
  onerror: (() => void) | null;
  onend: (() => void) | null;
}

interface SpeechWindow extends Window {
  SpeechRecognition?: new () => SpeechRecognitionInstance;
  webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
}

const STARTER_PROMPTS = [
  'How should I schedule paddy irrigation this week?',
  'What documents do I need for PM-KISAN e-KYC?',
  'Give me a basic organic soil carbon plan for red loam.',
  'How do I inspect ragi for early blast symptoms?',
];

function previewReply(prompt: string, language: Language): string {
  const lower = prompt.toLowerCase();
  if (lower.includes('pm-kisan') || lower.includes('scheme') || lower.includes('kisan')) {
    return language === 'kn'
      ? 'ಪೂರ್ವವೀಕ್ಷಣೆ ಉತ್ತರ: PM-KISAN ಗೆ ಆಧಾರ್ ಕಾರ್ಡ್, RTC/ಪಹಣಿ ಮತ್ತು NPCI ಲಿಂಕ್ ಮಾಡಿದ ಬ್ಯಾಂಕ್ ಖಾತೆ ಬೇಕು. ಇತ್ತೀಚಿನ ಮಾಹಿತಿಗೆ pmkisan.gov.in ಪರಿಶೀಲಿಸಿ.'
      : 'Preview reply: For PM-KISAN you generally need your Aadhaar card, updated RTC/Pahani land record, and an NPCI-seeded bank account. Confirm live status on pmkisan.gov.in.';
  }
  if (lower.includes('soil') || lower.includes('carbon') || lower.includes('fertilizer')) {
    return 'Preview reply: To lift low organic carbon in red sandy loam, add farmyard manure (FYM) or compost during ploughing and consider a green manure crop such as sunnhemp before transplanting.';
  }
  if (lower.includes('ragi') || lower.includes('blast') || lower.includes('disease')) {
    return 'Preview reply: Check ear head necks and damp field borders after cloudy, humid mornings. Avoid heavy late urea doses and confirm fungicide choice with your local Raitha Samparka Kendra (RSK).';
  }
  if (lower.includes('paddy') || lower.includes('irrigation') || lower.includes('water')) {
    return 'Preview reply: During vegetative growth, shallow standing water (2–3 cm) with intermittent wetting helps root strength and saves canal/borewell power. Check the 5-day rain chance on Overview before releasing water.';
  }
  return 'Demo reply: Sign in to send this question to Mithra. Live answers require an AI provider configured on the server.';
}

export default function ChatView({ profile, language, isDemo }: ChatViewProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      text:
        language === 'kn'
          ? `ನಮಸ್ಕಾರ ${profile.name}! ${isDemo ? 'ಇದು ಮಿತ್ರ ಚಾಟ್‌ನ ಡೆಮೊ ಪೂರ್ವವೀಕ್ಷಣೆ.' : 'ಮಿತ್ರನಿಗೆ ಕೃಷಿ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ.'}`
          : `Welcome, ${profile.name}. ${isDemo ? 'This is a local demo with sample replies.' : 'Ask Mithra a farming question.'}`,
      timestamp: 'Now',
    },
  ]);
  const [input, setInput] = useState('');
  const [isListening, setIsListening] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [voiceNotice, setVoiceNotice] = useState('');
  const [chatError, setChatError] = useState('');
  const [sending, setSending] = useState(false);
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);

  const bcp47 =
    LANGUAGE_OPTIONS.find((opt) => opt.id === language)?.bcp47 ?? 'en-IN';

  useEffect(() => {
    return () => {
      window.speechSynthesis?.cancel();
      recognitionRef.current?.stop();
    };
  }, []);

  const stopSpeaking = () => {
    window.speechSynthesis?.cancel();
    setIsSpeaking(false);
  };

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = bcp47;
    utterance.onstart = () => setIsSpeaking(true);
    utterance.onend = () => setIsSpeaking(false);
    utterance.onerror = () => setIsSpeaking(false);
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceInput = () => {
    setVoiceNotice('');
    if (isListening) {
      recognitionRef.current?.stop();
      recognitionRef.current = null;
      setIsListening(false);
      return;
    }

    const win = window as SpeechWindow;
    const Recognition = win.SpeechRecognition ?? win.webkitSpeechRecognition;
    if (!Recognition) {
      setVoiceNotice('Voice recognition is not supported in this browser.');
      return;
    }

    const recognition = new Recognition();
    recognition.lang = bcp47;
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript ?? '';
      if (transcript) {
        setInput(transcript);
      }
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognition.onerror = () => {
      setVoiceNotice('Microphone input could not be captured. Check browser permissions.');
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognition.onend = () => {
      setIsListening(false);
      recognitionRef.current = null;
    };
    recognitionRef.current = recognition;
    recognition.start();
    setIsListening(true);
  };

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || sending) return;
    const now = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
    const userMessage: ChatMessage = { id: `u-${Date.now()}`, role: 'user', text: trimmed, timestamp: now };
    setMessages((prev) => [
      ...prev,
      userMessage,
    ]);
    setInput('');
    setChatError('');
    if (isDemo) {
      const reply = previewReply(trimmed, language);
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: reply, timestamp: now }]);
      speak(reply);
      return;
    }
    setSending(true);
    try {
      const priorMessages = messages.slice(-12).map((message) => ({
        role: message.role,
        content: message.text,
      }));
      const languageName = LANGUAGE_OPTIONS.find((option) => option.id === language)?.label ?? 'English';
      const result = await apiRequest<{ reply: string }>('/features/ai/chat', {
        method: 'POST',
        authenticated: true,
        body: { message: trimmed, language: languageName, conversation: priorMessages },
      });
      setMessages((prev) => [...prev, { id: `a-${Date.now()}`, role: 'assistant', text: result.reply, timestamp: now }]);
      speak(result.reply);
    } catch (error) {
      setChatError((error as Error).message);
    } finally {
      setSending(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    sendMessage(input);
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#1D3549] via-[#1C4742] to-[#1B5E3A] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4 min-w-0">
          <MithraMascot size="md" className="shrink-0 drop-shadow-[0_6px_12px_rgba(0,0,0,0.35)]" />
          <div>
            <p className="text-xs font-medium text-[#FCE394]">
              {isDemo ? 'Demo mode · Replies are sample content' : 'Connected to your Krishi Mithra account'}
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Mithra Assistant
            </h1>
          </div>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <MithraWaveGraphic active={isListening || isSpeaking} />
          <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5">
            <p className="text-xs text-white/80">Voice language</p>
            <p className="text-sm font-semibold text-[#BDF2D8]">
              {LANGUAGE_OPTIONS.find((opt) => opt.id === language)?.native ?? 'English'}
            </p>
          </div>
        </div>
      </div>

      <div className="border border-[#DCE2DA] dark:border-[#24302A] rounded-2xl bg-white dark:bg-[#131A16] flex flex-col min-h-[460px] overflow-hidden">
        <div className="flex-1 p-5 sm:p-6 space-y-4 overflow-y-auto bg-gradient-to-b from-[#FCF9F3] to-white dark:from-[#121915] dark:to-[#131A16]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                msg.role === 'user' ? 'ml-auto items-end' : 'items-start'
              }`}
            >
              <div
                className={`px-4 py-3 rounded-xl text-sm leading-relaxed ${
                  msg.role === 'user'
                    ? 'bg-[#1B5E3A] text-white dark:bg-[#2F7D52]'
                    : 'bg-[#EEF5EE] border border-[#D4E6D6] dark:border-[#243629] dark:bg-[#1B261F] text-[#17211B] dark:text-[#ECF1EE]'
                }`}
              >
                {msg.text}
              </div>
              <span className="mt-1 text-[11px] text-[#6A786F] dark:text-[#7E8E84] tabular-nums">
                {msg.role === 'user' ? 'You' : isDemo ? 'Mithra (Demo)' : 'Mithra'} · {msg.timestamp}
              </span>
            </div>
          ))}
        </div>

        <div className="border-t border-[#DCE2DA] dark:border-[#24302A] p-4 bg-[#FAFBFA] dark:bg-[#101713] space-y-3">
          {voiceNotice && (
            <p className="text-xs text-[#B45309] dark:text-[#E59C47]" role="status">
              {voiceNotice}
            </p>
          )}
          {chatError && (
            <p className="text-xs text-red-700 dark:text-red-300" role="alert">{chatError}</p>
          )}

          <div className="flex flex-wrap gap-1.5">
            {STARTER_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                disabled={sending}
                onClick={() => void sendMessage(prompt)}
                className="px-2.5 py-1 text-xs rounded-md border border-[#DCE2DA] dark:border-[#2A3730] bg-white dark:bg-[#151D19] text-[#45534A] dark:text-[#B1BFB5] hover:border-[#1B5E3A] dark:hover:border-[#49B178] transition-colors cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} className="flex gap-2">
            <button
              type="button"
              onClick={toggleVoiceInput}
              aria-label={isListening ? 'Stop listening' : 'Speak question'}
              title={isListening ? 'Stop listening' : 'Speak question'}
              className={`h-11 w-11 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer ${
                isListening
                  ? 'border-[#B91C1C] bg-[#FDECEC] text-[#B91C1C]'
                  : 'border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16] text-[#35443B] dark:text-[#C5D1C9]'
              }`}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isDemo ? 'Ask or speak a sample farming question...' : 'Ask Mithra a farming question...'}
              className="flex-1 h-11 px-3.5 text-sm rounded-lg border border-[#CFD7CE] dark:border-[#2C3A33] bg-white dark:bg-[#131A16]"
            />
            {isSpeaking && (
              <button
                type="button"
                onClick={stopSpeaking}
                aria-label="Stop speaking"
                className="h-11 px-3 inline-flex items-center justify-center rounded-lg border border-[#B91C1C] text-[#B91C1C] bg-[#FDECEC] shrink-0 cursor-pointer"
              >
                <Square className="w-4 h-4" />
              </button>
            )}
            <button
              type="submit"
              disabled={sending}
              aria-label="Send message"
              className="h-11 px-4 inline-flex items-center gap-2 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors shrink-0 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
