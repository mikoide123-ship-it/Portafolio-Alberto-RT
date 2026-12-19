import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  AlertCircle,
  ArrowUp,
  ArrowUpRight,
  RotateCcw,
  Square,
  X,
} from 'lucide-react';
import type { ServiceType, ViewId } from '../data/brandData';
import { HARDWARE_EASE } from './MotionTypography';

interface HydrogenAssistantProps {
  onNavigate: (view: ViewId) => void;
  onStartQuote: (service: ServiceType) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
}

const SUGGESTED_PROMPTS = [
  '¿Qué proyectos con IA ha construido Alberto RT?',
  '¿Cómo funciona RT Music y su estación en GCP?',
  'Quiero cotizar una app con IA o domótica Aura',
];

const HydrogenSparkIcon: React.FC<{ className?: string }> = ({ className = 'h-5 w-5' }) => (
  <svg
    viewBox="0 0 28 28"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <defs>
      <linearGradient
        id="hydrogen-spark-grad"
        x1="4"
        y1="3"
        x2="24"
        y2="25"
        gradientUnits="userSpaceOnUse"
      >
        <stop offset="0%" stopColor="#FFFFFF" />
        <stop offset="55%" stopColor="#93C5FD" />
        <stop offset="100%" stopColor="#3B82F6" />
      </linearGradient>
    </defs>
    <path
      d="M14 2.5C15.1 8.8 19.2 12.9 25.5 14C19.2 15.1 15.1 19.2 14 25.5C12.9 19.2 8.8 15.1 2.5 14C8.8 12.9 12.9 8.8 14 2.5Z"
      fill="url(#hydrogen-spark-grad)"
    />
    <circle cx="21.5" cy="6.5" r="1.4" fill="#93C5FD" />
  </svg>
);

export const HydrogenAssistant: React.FC<HydrogenAssistantProps> = ({
  onNavigate,
  onStartQuote,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isStreaming, setIsStreaming] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const abortRef = useRef<AbortController | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 140);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.clearTimeout(focusTimer);
    };
  }, [isOpen]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isStreaming, errorMessage]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const stopStreaming = () => {
    abortRef.current?.abort();
    abortRef.current = null;
    setIsStreaming(false);
  };

  const resetChat = () => {
    stopStreaming();
    setMessages([]);
    setErrorMessage(null);
    setInput('');
  };

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || isStreaming) return;

    setErrorMessage(null);
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };
    const modelMsgId = `m-${Date.now() + 1}`;
    const nextHistory = [...messages, userMsg];

    setMessages([...nextHistory, { id: modelMsgId, role: 'model', text: '' }]);
    setInput('');
    setIsStreaming(true);

    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const response = await fetch('/api/hydrogen/stream', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: nextHistory.map((m) => ({ role: m.role, text: m.text })),
        }),
        signal: controller.signal,
      });

      if (!response.ok) {
        let serverError = `Error ${response.status} al conectar con Gemini Hydrogen.`;
        try {
          const payload = (await response.json()) as { error?: string };
          if (payload?.error) serverError = payload.error;
        } catch {
          // keep default
        }
        setMessages((prev) => prev.filter((m) => m.id !== modelMsgId));
        setErrorMessage(serverError);
        setIsStreaming(false);
        return;
      }

      const reader = response.body?.getReader();
      if (!reader) {
        throw new Error('La respuesta del servidor no incluyó un flujo legible.');
      }

      const decoder = new TextDecoder();
      let buffer = '';

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });

        const events = buffer.split('\n\n');
        buffer = events.pop() ?? '';

        for (const evt of events) {
          const line = evt
            .split('\n')
            .find((l) => l.startsWith('data: '));
          if (!line) continue;

          try {
            const parsed = JSON.parse(line.slice(6)) as {
              text?: string;
              done?: boolean;
              error?: string;
            };
            if (parsed.error) {
              setErrorMessage(parsed.error);
              setMessages((prev) =>
                prev.filter((m) => !(m.id === modelMsgId && m.text.length === 0))
              );
              break;
            }
            if (parsed.text) {
              setMessages((prev) =>
                prev.map((m) =>
                  m.id === modelMsgId ? { ...m, text: m.text + parsed.text } : m
                )
              );
            }
          } catch {
            // ignore partial SSE JSON
          }
        }
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        setMessages((prev) =>
          prev.filter((m) => !(m.id === modelMsgId && m.text.length === 0))
        );
      } else {
        setMessages((prev) =>
          prev.filter((m) => !(m.id === modelMsgId && m.text.length === 0))
        );
        setErrorMessage(
          err instanceof Error
            ? err.message
            : 'No se pudo conectar con Gemini Hydrogen.'
        );
      }
    } finally {
      abortRef.current = null;
      setIsStreaming(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  return (
    <>
      {/* Floating Gemini Hydrogen Assistant Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Asistente Gemini Hydrogen"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            transition={{ duration: 0.2, ease: HARDWARE_EASE }}
            className="surface-l1 fixed bottom-[134px] right-4 z-50 flex h-[min(520px,calc(100vh-164px))] w-[min(392px,calc(100vw-2rem))] flex-col overflow-hidden rounded-2xl border-white/[0.11] bg-[#0A0B0E]/98 backdrop-blur-xl lg:bottom-[84px] lg:right-6"
          >
            {/* Header */}
            <header className="flex items-center justify-between gap-3 border-b border-white/[0.07] px-4 py-3.5">
              <div className="flex min-w-0 items-center gap-2.5">
                <div className="surface-l2 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl">
                  <HydrogenSparkIcon className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0">
                  <h2 className="truncate font-display text-sm font-bold tracking-tight text-white">
                    Gemini Hydrogen
                  </h2>
                  <p className="font-mono-tabular truncate text-[10px] text-zinc-400">
                    gemini-4-hydrogen · Alberto RT
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 0 && (
                  <button
                    type="button"
                    onClick={resetChat}
                    aria-label="Nueva conversación"
                    title="Nueva conversación"
                    className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition duration-200 ease-hardware hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Cerrar Gemini Hydrogen"
                  className="flex h-8 w-8 items-center justify-center rounded-lg text-zinc-400 transition duration-200 ease-hardware hover:bg-white/[0.06] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </header>

            {/* Messages Area */}
            <div
              ref={scrollRef}
              className="flex-1 space-y-4 overflow-y-auto px-4 py-4"
            >
              {messages.length === 0 ? (
                <div className="space-y-4 pt-1">
                  <div className="surface-l2 rounded-xl p-4">
                    <p className="font-display text-sm font-bold text-white">
                      Asistente del Ecosistema Alberto RT
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-zinc-400">
                      Pregúntame sobre los proyectos con IA, la estación en Google Cloud, las
                      certificaciones oficiales o cómo cotizar tu app o espacio inteligente Aura.
                    </p>
                  </div>

                  <div className="space-y-2">
                    <p className="font-mono-tabular text-[10px] tracking-[0.12em] text-zinc-500">
                      CONSULTAS RÁPIDAS
                    </p>
                    {SUGGESTED_PROMPTS.map((prompt) => (
                      <button
                        key={prompt}
                        type="button"
                        onClick={() => void sendMessage(prompt)}
                        className="group flex w-full items-center justify-between gap-2 rounded-xl border border-white/[0.07] bg-[#0D0F14] px-3.5 py-2.5 text-left text-xs text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:bg-[#111318] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                      >
                        <span>{prompt}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-colors group-hover:text-white" />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                messages.map((msg) => {
                  const isUser = msg.role === 'user';
                  const isPendingEmpty = !isUser && msg.text.length === 0 && isStreaming;
                  return (
                    <div
                      key={msg.id}
                      className={`flex ${isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[88%] rounded-2xl px-3.5 py-2.5 text-[13px] leading-relaxed ${
                          isUser
                            ? 'btn-obsidian-primary text-white'
                            : 'surface-l2 text-zinc-200'
                        }`}
                      >
                        {isPendingEmpty ? (
                          <span className="font-mono-tabular inline-flex items-center gap-1.5 text-[11px] text-zinc-300">
                            <span>Pensando con Hydrogen</span>
                            <span className="preview-cursor inline-block h-3 w-1.5 bg-[#60A5FA]" />
                          </span>
                        ) : (
                          <div className="whitespace-pre-wrap break-words">{msg.text}</div>
                        )}
                      </div>
                    </div>
                  );
                })
              )}

              {errorMessage && (
                <div
                  role="alert"
                  className="flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-200"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                  <span>{errorMessage}</span>
                </div>
              )}
            </div>

            {/* Quiet Quick Action Shortcuts */}
            <div className="flex items-center justify-between gap-2 border-t border-white/[0.07] bg-[#07080B] px-4 py-2 text-[11px]">
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onNavigate('proyectos');
                }}
                className="font-mono-tabular inline-flex items-center gap-1 text-zinc-400 transition duration-200 ease-hardware hover:text-white"
              >
                <span>Proyectos</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsOpen(false);
                  onStartQuote('ai-app');
                }}
                className="font-mono-tabular inline-flex items-center gap-1 text-zinc-200 transition duration-200 ease-hardware hover:text-white"
              >
                <span>Cotizar &amp; ID</span>
                <ArrowUpRight className="h-3 w-3 text-zinc-400" />
              </button>
            </div>

            {/* Input Form */}
            <form
              onSubmit={handleSubmit}
              className="flex items-end gap-2 border-t border-white/[0.07] bg-[#0A0B0E] p-3"
            >
              <textarea
                ref={inputRef}
                rows={1}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Pregunta a Gemini Hydrogen..."
                aria-label="Escribe tu consulta para Gemini Hydrogen"
                className="max-h-24 min-h-[40px] flex-1 resize-none rounded-xl border border-white/[0.09] bg-[#111318] px-3.5 py-2.5 text-xs text-white placeholder:text-zinc-500 focus:border-white/[0.22] focus:outline-none"
              />

              {isStreaming ? (
                <button
                  type="button"
                  onClick={stopStreaming}
                  aria-label="Detener respuesta"
                  className="surface-l2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-zinc-200 transition duration-200 ease-hardware hover:border-rose-400/50 hover:text-white"
                >
                  <Square className="h-3.5 w-3.5 fill-current" />
                </button>
              ) : (
                <button
                  type="submit"
                  disabled={!input.trim()}
                  aria-label="Enviar mensaje"
                  className="btn-obsidian-primary flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  <ArrowUp className="h-4 w-4" />
                </button>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Floating Gemini Hydrogen Machined Obsidian Pill */}
      <motion.button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-label={isOpen ? 'Cerrar Gemini Hydrogen' : 'Abrir asistente Gemini Hydrogen'}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
        transition={{ duration: 0.16, ease: HARDWARE_EASE }}
        className={`group fixed bottom-[76px] right-4 z-40 inline-flex min-h-[44px] items-center gap-2.5 rounded-2xl border px-3.5 py-2 backdrop-blur-md transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] lg:bottom-6 lg:right-6 ${
          isOpen
            ? 'border-white/[0.22] bg-[#111318] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
            : 'border-white/[0.11] bg-[#0A0B0E]/95 text-zinc-100 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] hover:border-white/[0.2] hover:bg-[#111318]'
        }`}
      >
        <span className="relative flex h-6 w-6 shrink-0 items-center justify-center">
          <HydrogenSparkIcon className="h-4.5 w-4.5" />
        </span>
        <span className="hidden pr-1 sm:inline-flex sm:flex-col sm:items-start sm:leading-none">
          <span className="font-display text-xs font-semibold tracking-tight text-white">
            Gemini Hydrogen
          </span>
          <span className="font-mono-tabular mt-0.5 text-[9.5px] text-zinc-400">
            Asistente IA
          </span>
        </span>
      </motion.button>
    </>
  );
};
