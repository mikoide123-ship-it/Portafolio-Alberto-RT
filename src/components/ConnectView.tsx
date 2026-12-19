import React, { useMemo } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  MessageSquare,
} from 'lucide-react';
import {
  BRAND_LINKS,
  SCOPE_OPTIONS,
  SERVICE_OPTIONS,
  buildWhatsAppUrl,
  type ScopeLevel,
  type ServiceType,
} from '../data/brandData';
import { DynamicQrSvg, GoogleSignatureDots, RtBrandMark } from './BrandVisuals';
import { KineticTitle } from './MotionTypography';

interface ConnectViewProps {
  quoteStep: 1 | 2 | 3;
  onStepChange: (step: 1 | 2 | 3) => void;
  selectedService: ServiceType;
  onServiceChange: (service: ServiceType) => void;
  selectedScope: ScopeLevel;
  onScopeChange: (scope: ScopeLevel) => void;
  clientNote: string;
  onClientNoteChange: (note: string) => void;
  onCopy: (text: string, label: string) => void;
}

export const ConnectView: React.FC<ConnectViewProps> = ({
  quoteStep,
  onStepChange,
  selectedService,
  onServiceChange,
  selectedScope,
  onScopeChange,
  clientNote,
  onClientNoteChange,
  onCopy,
}) => {
  const activeService = SERVICE_OPTIONS.find((s) => s.id === selectedService)!;
  const activeScope = SCOPE_OPTIONS.find((s) => s.id === selectedScope)!;

  const quoteSummaryText = useMemo(() => {
    const lines = [
      'Solicitud de Cotización — Digital Innovation & AI Solutions',
      '--------------------------------------------------',
      `Servicio: ${activeService.label} (${activeService.brand})`,
      `Nivel de alcance: ${activeScope.label} (${activeScope.timeline})`,
      `Enfoque: ${activeScope.desc}`,
    ];
    if (clientNote.trim()) {
      lines.push(`Contexto adicional: ${clientNote.trim()}`);
    }
    lines.push('Contacto: Jose Alberto Rodríguez Téllez (Alberto RT)');
    return lines.join('\n');
  }, [activeService, activeScope, clientNote]);

  const whatsappUrl = useMemo(() => buildWhatsAppUrl(quoteSummaryText), [quoteSummaryText]);

  return (
    <div className="space-y-10">
      <header className="border-b border-white/[0.07] pb-8">
        <p className="font-mono-tabular text-[11px] font-medium tracking-[0.14em] text-zinc-400">
          COTIZACIÓN DIRECTA // IDENTIDAD VERIFICADA
        </p>
        <KineticTitle
          as="h1"
          text="Cotizador Interactivo & Credencial Digital"
          className="headline-balance mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.15rem]"
        />
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
          Configura un requerimiento en 3 pasos para generar un resumen estructurado listo para
          WhatsApp, o escanea la credencial digital para conectar en LinkedIn.
        </p>
      </header>

      <div className="grid items-start gap-6 lg:grid-cols-12">
        {/* Left: 3-Step Service Quote Estimator */}
        <section
          aria-labelledby="estimator-heading"
          className="surface-l1 rounded-2xl p-6 sm:p-8 lg:col-span-7"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] pb-5">
            <div>
              <h2
                id="estimator-heading"
                className="font-display text-lg font-bold tracking-tight text-white"
              >
                Cotizador Rápido de Servicios
              </h2>
              <p className="font-mono-tabular mt-0.5 text-xs text-zinc-400">
                Paso {quoteStep} de 3
              </p>
            </div>

            <div className="flex items-center gap-1.5" role="group" aria-label="Pasos del cotizador">
              {([1, 2, 3] as const).map((step) => {
                const isCurrent = quoteStep === step;
                const isDone = quoteStep > step;
                return (
                  <button
                    key={step}
                    type="button"
                    onClick={() => onStepChange(step)}
                    aria-label={`Ir al paso ${step}`}
                    aria-current={isCurrent ? 'step' : undefined}
                    className={`font-mono-tabular flex h-9 w-9 items-center justify-center rounded-lg text-xs font-semibold transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                      isCurrent
                        ? 'btn-obsidian-primary text-white'
                        : isDone
                          ? 'border border-emerald-500/30 bg-emerald-500/[0.08] text-emerald-400'
                          : 'surface-l2 text-zinc-400 hover:text-white'
                    }`}
                  >
                    {isDone ? <Check className="h-3.5 w-3.5" /> : step}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 1: Service Division */}
          {quoteStep === 1 && (
            <div className="mt-6 space-y-4">
              <p className="font-mono-tabular text-xs font-medium tracking-[0.06em] text-zinc-300">
                01 // SELECCIONA EL TIPO DE SERVICIO
              </p>

              <div className="space-y-3">
                {SERVICE_OPTIONS.map((service) => {
                  const Icon = service.icon;
                  const selected = selectedService === service.id;
                  return (
                    <button
                      key={service.id}
                      type="button"
                      onClick={() => onServiceChange(service.id)}
                      className={`flex w-full items-start gap-4 rounded-xl border p-4 text-left transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        selected
                          ? 'surface-l2 border-white/[0.22]'
                          : 'border-white/[0.06] bg-[#07080B] hover:border-white/[0.14]'
                      }`}
                    >
                      <Icon
                        className={`mt-0.5 h-4.5 w-4.5 shrink-0 transition-colors ${
                          selected ? 'text-white' : 'text-zinc-500'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-display text-sm font-semibold text-white">
                            {service.label}
                          </span>
                          <span className="font-mono-tabular text-[11px] text-zinc-500">
                            {service.brand}
                          </span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                          {service.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex justify-end pt-3">
                <button
                  type="button"
                  onClick={() => onStepChange(2)}
                  className="btn-obsidian-primary inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                >
                  <span>Definir alcance</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 2: Scope & Optional Note */}
          {quoteStep === 2 && (
            <div className="mt-6 space-y-5">
              <p className="font-mono-tabular text-xs font-medium tracking-[0.06em] text-zinc-300">
                02 // SELECCIONA EL NIVEL DE ALCANCE
              </p>

              <div className="grid gap-3 sm:grid-cols-3">
                {SCOPE_OPTIONS.map((scope) => {
                  const selected = selectedScope === scope.id;
                  return (
                    <button
                      key={scope.id}
                      type="button"
                      onClick={() => onScopeChange(scope.id)}
                      className={`flex flex-col justify-between rounded-xl border p-4 text-left transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        selected
                          ? 'surface-l2 border-white/[0.22]'
                          : 'border-white/[0.06] bg-[#07080B] hover:border-white/[0.14]'
                      }`}
                    >
                      <div>
                        <p className="font-display text-sm font-semibold text-white">
                          {scope.label}
                        </p>
                        <p className="font-mono-tabular mt-1 text-xs text-zinc-300">
                          {scope.timeline}
                        </p>
                        <p className="mt-2.5 text-xs leading-relaxed text-zinc-400">
                          {scope.desc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div>
                <label htmlFor="quote-client-note" className="block text-xs font-medium text-zinc-300">
                  Detalle breve o contexto adicional (opcional)
                </label>
                <textarea
                  id="quote-client-note"
                  rows={3}
                  value={clientNote}
                  onChange={(e) => onClientNoteChange(e.target.value)}
                  placeholder="Ej. Integración de Gemini API en app móvil o instalación de 6 cámaras IP y automatización Alexa."
                  className="mt-2 w-full rounded-xl border border-white/[0.09] bg-[#111318] px-3.5 py-2.5 text-sm text-white placeholder:text-zinc-500 focus:border-white/[0.22] focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={() => onStepChange(1)}
                  className="surface-l2 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white whitespace-nowrap shrink-0"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Atrás</span>
                </button>
                <button
                  type="button"
                  onClick={() => onStepChange(3)}
                  className="btn-obsidian-primary inline-flex min-h-[40px] items-center gap-2 rounded-xl px-5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                >
                  <span>Generar resumen</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Structured Summary + Copy & WhatsApp */}
          {quoteStep === 3 && (
            <div className="mt-6 space-y-5">
              <div className="flex items-center justify-between">
                <p className="font-mono-tabular text-xs font-medium tracking-[0.06em] text-zinc-300">
                  03 // RESUMEN ESTRUCTURADO
                </p>
                <button
                  type="button"
                  onClick={() => onStepChange(1)}
                  className="text-xs font-medium text-zinc-400 transition duration-200 ease-hardware hover:text-white"
                >
                  Editar selección
                </button>
              </div>

              <div className="divide-y divide-white/[0.07] rounded-xl border border-white/[0.07] bg-[#050507] p-5">
                <div className="grid gap-4 pb-4 sm:grid-cols-2">
                  <div>
                    <p className="font-mono-tabular text-[10px] tracking-[0.08em] text-zinc-500">
                      SERVICIO SELECCIONADO
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{activeService.label}</p>
                    <p className="text-xs text-zinc-400">{activeService.brand}</p>
                  </div>
                  <div>
                    <p className="font-mono-tabular text-[10px] tracking-[0.08em] text-zinc-500">
                      NIVEL DE ALCANCE
                    </p>
                    <p className="mt-1 text-sm font-semibold text-white">{activeScope.label}</p>
                    <p className="font-mono-tabular text-xs text-zinc-300">
                      {activeScope.timeline}
                    </p>
                  </div>
                </div>

                <div className="pt-4">
                  <p className="font-mono-tabular text-[10px] tracking-[0.08em] text-zinc-500">
                    VISTA PREVIA DEL MENSAJE
                  </p>
                  <pre className="mt-2 whitespace-pre-wrap font-sans text-xs leading-relaxed text-zinc-300">
                    {quoteSummaryText}
                  </pre>
                </div>
              </div>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() => onCopy(quoteSummaryText, 'Resumen de cotización copiado')}
                  className="surface-l2 inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-100 transition duration-200 ease-hardware hover:border-white/[0.18] hover:text-white whitespace-nowrap"
                >
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>Copiar resumen</span>
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-obsidian-primary inline-flex min-h-[42px] flex-1 items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap"
                >
                  <MessageSquare className="h-3.5 w-3.5" />
                  <span>Enviar por WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <p className="font-mono-tabular text-xs text-zinc-500">
                WhatsApp directo: {BRAND_LINKS.whatsappNumber}
              </p>
            </div>
          )}
        </section>

        {/* Right: Vertical Google Badge Digital Credential */}
        <section aria-labelledby="digital-badge-heading" className="lg:col-span-5">
          <div className="surface-l1 relative mx-auto max-w-sm overflow-hidden rounded-3xl bg-[#07080B] p-7">
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#4285F4] via-[#EA4335] via-[#FBBC05] to-[#34A853]"
            />

            <div className="flex items-center justify-between border-b border-white/[0.07] pb-5">
              <RtBrandMark className="h-9 w-12" />
              <div className="text-right">
                <p className="font-mono-tabular text-[11px] font-medium text-zinc-200">
                  Digital ID
                </p>
                <p className="text-xs text-zinc-400">Alberto RT</p>
              </div>
            </div>

            <div className="mt-6">
              <h2
                id="digital-badge-heading"
                className="font-display text-xl font-bold leading-snug tracking-tight text-white"
              >
                Jose Alberto Rodríguez Téllez
              </h2>
              <p className="mt-1 text-sm font-medium text-zinc-300">
                Digital Innovation &amp; AI Solutions
              </p>
              <div className="mt-3 flex items-center justify-between text-xs text-zinc-400">
                <span>Creador y Fundador</span>
                <GoogleSignatureDots size="sm" />
              </div>
            </div>

            {/* Scannable Vector QR Container */}
            <div className="surface-l2 mt-6 flex flex-col items-center rounded-2xl p-5">
              <div className="rounded-xl bg-white p-3">
                <DynamicQrSvg value={BRAND_LINKS.linkedin} className="h-44 w-44" />
              </div>
              <p className="mt-3 text-center font-mono-tabular text-[11px] text-zinc-400">
                Escanea para abrir LinkedIn
              </p>
            </div>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                onClick={() =>
                  onCopy(BRAND_LINKS.linkedin, 'Enlace de LinkedIn copiado al portapapeles')
                }
                className="surface-l2 flex min-h-[42px] w-full items-center justify-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-100 transition duration-200 ease-hardware hover:border-white/[0.18] hover:text-white"
              >
                <Copy className="h-3.5 w-3.5 text-zinc-400" />
                <span>Copiar enlace del perfil</span>
              </button>

              <a
                href={BRAND_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] w-full items-center justify-center gap-1.5 rounded-xl text-xs font-medium text-zinc-400 transition duration-200 ease-hardware hover:text-white"
              >
                <span>Abrir perfil en LinkedIn</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};
