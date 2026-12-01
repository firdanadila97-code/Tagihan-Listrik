import { useState, useRef, useEffect, type FormEvent, type KeyboardEvent } from 'react';
import {
  MessageSquare,
  X,
  Send,
  RotateCcw,
  Zap,
  AlertCircle,
  Loader2,
  ArrowUpRight,
} from 'lucide-react';

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const WELCOME_MESSAGE: ChatMessage = {
  id: 'welcome',
  role: 'model',
  text: 'Halo! Saya Konsultan Energi EcoVolt Indonesia. Ada yang ingin ditanyakan seputar cara menekan tagihan listrik, perbandingan panel surya & turbin angin, atau rekomendasi produk hemat daya untuk rumah Anda?',
};

const QUICK_PROMPTS = [
  'Cara hemat listrik AC di rumah?',
  'Bandingkan panel surya & turbin angin',
  'Rekomendasi produk untuk tagihan Rp 1,5 jt',
  'Berapa lama balik modal Solar Kit 300Wp?',
];

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, idx) => {
    const trimmed = line.trim();
    if (!trimmed) {
      return <div key={idx} className="h-2" />;
    }

    const isBullet = trimmed.startsWith('- ') || trimmed.startsWith('* ');
    const content = isBullet ? trimmed.slice(2) : line;

    // Render **bold** segments safely without raw HTML injection
    const parts = content.split(/(\*\*[^*]+\*\*)/g);
    const renderedParts = parts.map((part, pIdx) => {
      if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
        return (
          <strong key={pIdx} className="font-semibold text-slate-900">
            {part.slice(2, -2)}
          </strong>
        );
      }
      return <span key={pIdx}>{part}</span>;
    });

    if (isBullet) {
      return (
        <div key={idx} className="flex items-start gap-2 pl-1 my-0.5">
          <span className="text-[#10B981] font-bold leading-relaxed select-none">•</span>
          <span className="flex-1">{renderedParts}</span>
        </div>
      );
    }

    return (
      <p key={idx} className="leading-relaxed">
        {renderedParts}
      </p>
    );
  });
}

function createSessionId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return `ecovolt-${crypto.randomUUID()}`;
  }
  return `ecovolt-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function EcoChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [sessionId, setSessionId] = useState<string>(() => createSessionId());
  const [messages, setMessages] = useState<ChatMessage[]>([WELCOME_MESSAGE]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isStreaming]);

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 120);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e: globalThis.KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const sendMessage = async (textToSend: string) => {
    const trimmed = textToSend.trim();
    if (!trimmed || isStreaming) return;

    setErrorMessage('');
    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const assistantId = `model-${Date.now() + 1}`;

    const historyForApi = messages
      .filter((m) => m.id !== 'welcome' && m.text.trim().length > 0)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [
      ...prev,
      userMsg,
      { id: assistantId, role: 'model', text: '' },
    ]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: trimmed,
          sessionId,
          history: historyForApi,
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverErr = 'Gagal terhubung ke layanan asisten energi.';
        try {
          const data = await response.json();
          if (data?.error) serverErr = data.error;
        } catch {
          // ignore JSON parse error
        }
        throw new Error(serverErr);
      }

      if (!response.body) {
        throw new Error('Respons tidak tersedia dari server.');
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder('utf-8');
      let buffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const rawEvent of events) {
          const line = rawEvent
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          const jsonStr = line.slice(6).trim();
          if (!jsonStr) continue;

          const parsed = JSON.parse(jsonStr) as {
            type: 'chunk' | 'done' | 'error';
            text?: string;
            error?: string;
          };

          if (parsed.type === 'chunk' && parsed.text) {
            setMessages((prev) =>
              prev.map((m) =>
                m.id === assistantId ? { ...m, text: m.text + parsed.text } : m
              )
            );
          } else if (parsed.type === 'error') {
            throw new Error(
              parsed.error || 'Terjadi gangguan saat memproses jawaban.'
            );
          }
        }
      }
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return;
      }
      const msg =
        err instanceof Error
          ? err.message
          : 'Terjadi kesalahan koneksi. Silakan coba lagi.';
      setErrorMessage(msg);
      // Remove empty assistant placeholder on error
      setMessages((prev) =>
        prev.filter((m) => !(m.id === assistantId && m.text.trim() === ''))
      );
    } finally {
      setIsStreaming(false);
      abortRef.current = null;
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  const handleReset = () => {
    abortRef.current?.abort();
    setIsStreaming(false);
    setErrorMessage('');
    setSessionId(createSessionId());
    setMessages([WELCOME_MESSAGE]);
  };

  const showQuickPrompts = messages.length <= 1 && !isStreaming;

  return (
    <>
      {/* Floating Chat Launcher Button */}
      {!isOpen && (
        <button
          type="button"
          onClick={() => setIsOpen(true)}
          aria-label="Buka Konsultan Energi EcoVolt"
          className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2.5 px-4 py-3 text-sm font-semibold text-white bg-[#065F46] hover:bg-[#054d39] active:scale-[0.98] rounded-2xl shadow-lg border border-white/15 transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
        >
          <span className="inline-flex items-center justify-center w-7 h-7 rounded-lg bg-white/15 shrink-0">
            <MessageSquare className="w-4 h-4 text-[#F59E0B]" />
          </span>
          <span className="whitespace-nowrap">Tanya EcoVolt</span>
        </button>
      )}

      {/* Expandable Chatbot Window */}
      {isOpen && (
        <section
          aria-label="Konsultan Energi EcoVolt"
          className="fixed bottom-4 right-4 left-4 sm:left-auto sm:bottom-6 sm:right-6 z-50 sm:w-[400px] h-[min(580px,calc(100vh-5.5rem))] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden"
        >
          {/* Chat Header */}
          <div className="bg-[#065F46] text-white px-5 py-4 flex items-center justify-between gap-3 shrink-0">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-xl bg-white/15 flex items-center justify-center shrink-0">
                <Zap className="w-4 h-4 text-[#F59E0B] fill-[#F59E0B]" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-bold leading-tight truncate">
                  Konsultan Energi EcoVolt
                </h2>
                <p className="text-xs text-emerald-100/85 truncate mt-0.5">
                  Tanya tips hemat listrik &amp; energi surya
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={handleReset}
                title="Mulai ulang percakapan"
                aria-label="Mulai ulang percakapan"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-emerald-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                title="Tutup chat"
                aria-label="Tutup chat"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-emerald-100 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-2 focus-visible:outline-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4 bg-[#F9FAFB]">
            {messages.map((msg) => {
              const isUser = msg.role === 'user';
              return (
                <div
                  key={msg.id}
                  className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[86%] rounded-2xl px-4 py-3 text-sm ${
                      isUser
                        ? 'bg-[#065F46] text-white rounded-br-sm'
                        : 'bg-white text-slate-700 border border-slate-200 rounded-bl-sm shadow-2xs'
                    }`}
                  >
                    {isUser ? (
                      <p className="leading-relaxed whitespace-pre-wrap">
                        {msg.text}
                      </p>
                    ) : msg.text ? (
                      <div className="space-y-1">
                        {renderFormattedText(msg.text)}
                      </div>
                    ) : (
                      <div className="inline-flex items-center gap-2 text-xs text-slate-500 py-0.5">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-[#10B981]" />
                        <span>Menyiapkan jawaban...</span>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {/* Starter Quick Prompts */}
            {showQuickPrompts && (
              <div className="pt-2 space-y-2">
                <p className="text-xs font-medium text-slate-500 px-1">
                  Pertanyaan populer:
                </p>
                <div className="flex flex-col gap-2">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      type="button"
                      onClick={() => void sendMessage(prompt)}
                      className="text-left px-3.5 py-2.5 text-xs font-medium text-[#065F46] bg-white hover:bg-emerald-50 border border-slate-200 hover:border-[#10B981] rounded-xl transition-colors flex items-center justify-between gap-2"
                    >
                      <span>{prompt}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Error State */}
            {errorMessage && (
              <div
                role="alert"
                className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700"
              >
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-600" />
                <div className="space-y-1">
                  <p className="font-semibold">Tidak dapat mengirim pesan</p>
                  <p className="leading-relaxed">{errorMessage}</p>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-slate-200 shrink-0"
          >
            <div className="flex items-end gap-2">
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Tulis pertanyaan hemat energi Anda..."
                aria-label="Tulis pesan untuk Konsultan Energi EcoVolt"
                disabled={isStreaming}
                className="flex-1 resize-none max-h-28 px-3.5 py-2.5 text-sm bg-[#F9FAFB] text-slate-900 placeholder:text-slate-400 border border-slate-300 rounded-xl focus:outline-none focus:border-[#10B981] focus:ring-2 focus:ring-[#10B981]/20 disabled:opacity-60"
              />
              <button
                type="submit"
                disabled={isStreaming || !input.trim()}
                aria-label="Kirim pesan"
                className="inline-flex items-center justify-center w-11 h-11 rounded-xl text-white bg-[#065F46] hover:bg-[#054d39] disabled:bg-slate-300 disabled:cursor-not-allowed transition-colors shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F59E0B]"
              >
                {isStreaming ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <Send className="w-4 h-4" />
                )}
              </button>
            </div>
          </form>
        </section>
      )}
    </>
  );
}
