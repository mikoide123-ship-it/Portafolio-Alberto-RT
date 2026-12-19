import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Check, CheckCircle2, ChevronDown, Copy } from 'lucide-react';
import { BRAND_LINKS, CERTIFICATIONS, TECH_STACK_COLUMNS } from '../data/brandData';
import { GoogleSignatureDots } from './BrandVisuals';
import { HARDWARE_EASE, KineticTitle, SpotlightCard } from './MotionTypography';

export const CredentialsView: React.FC = () => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedModuleIndex, setSelectedModuleIndex] = useState<number>(7);
  const [santanderExpanded, setSantanderExpanded] = useState<boolean>(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const copyTimeoutRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current !== null) {
        window.clearTimeout(copyTimeoutRef.current);
      }
    };
  }, []);

  const handleCopyId = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = value;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }

    setCopiedKey(key);
    if (copyTimeoutRef.current !== null) {
      window.clearTimeout(copyTimeoutRef.current);
    }
    copyTimeoutRef.current = window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 1800);
  };

  const googleCert = CERTIFICATIONS[0];
  const santanderCert = CERTIFICATIONS[1];
  const activeModule = googleCert.modules[selectedModuleIndex] ?? googleCert.modules[0];

  const stripModuleNumber = (title: string) => title.replace(/^\d+\.\s*/, '');

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="flex flex-col justify-between gap-5 border-b border-white/[0.07] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono-tabular text-[11px] font-medium tracking-[0.14em] text-zinc-400">
            CREDENCIALES VERIFICABLES // ARQUITECTURA
          </p>
          <KineticTitle
            as="h1"
            text="Certificaciones & Stack Tecnológico"
            className="headline-balance mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.15rem]"
          />
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Formación oficial acreditada en Inteligencia Artificial de Google con verificación
            pública por módulo y stack técnico estructurado por capas de producción.
          </p>
        </div>

        <a
          href={BRAND_LINKS.credly}
          target="_blank"
          rel="noopener noreferrer"
          className="surface-l2 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-medium text-zinc-200 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
        >
          <span>Perfil oficial Credly</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
        </a>
      </header>

      {/* Asymmetric 12-Column Bento Grid for Verifiable Certifications */}
      <section aria-labelledby="certifications-heading" className="space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-zinc-500">
              REGISTRO DE ACREDITACIONES
            </p>
            <h2
              id="certifications-heading"
              className="mt-1 font-display text-xl font-bold tracking-tight text-white"
            >
              Certificaciones Oficiales
            </h2>
          </div>
          <GoogleSignatureDots size="sm" />
        </div>

        <div className="grid grid-cols-12 gap-5">
          {/* HERO CARD (12 Cols): Google AI Professional Certificate — Horizontal 2-Zone Telemetry Layout */}
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.045)"
            className="surface-l1 col-span-12 rounded-2xl"
          >
            <div className="grid lg:grid-cols-12">
              {/* Left Zone: Credential Identity, Copyable ID & Verified Actions */}
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono-tabular text-[11px] text-zinc-400">
                      {googleCert.issuer}
                    </span>
                    <span className="inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-medium text-emerald-400">
                      <span
                        className="h-1.5 w-1.5 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      <span>Verificado</span>
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold leading-tight tracking-tight text-white">
                    {googleCert.title}
                  </h3>

                  <div className="mt-2.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono-tabular text-[11px] text-zinc-400">
                    <span className="text-zinc-200">{googleCert.credentialTag}</span>
                    <span className="text-zinc-600" aria-hidden="true">
                      /
                    </span>
                    <span>{googleCert.issuedDate}</span>
                  </div>

                  {/* Copyable Monospace Verification ID Control */}
                  <div className="surface-l2 mt-5 flex items-center justify-between gap-3 rounded-xl px-3.5 py-2.5">
                    <div className="min-w-0">
                      <p className="font-mono-tabular text-[9.5px] tracking-[0.12em] text-zinc-500">
                        ID DE VERIFICACIÓN
                      </p>
                      <p className="font-mono-tabular mt-0.5 truncate text-xs font-medium text-zinc-100">
                        {googleCert.serialOrId}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => void handleCopyId(googleCert.serialOrId, 'google-main')}
                      className="inline-flex min-h-[32px] shrink-0 items-center gap-1.5 rounded-lg border border-white/[0.08] bg-[#0A0B0E] px-2.5 py-1 font-mono-tabular text-[11px] font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.18] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      {copiedKey === 'google-main' ? (
                        <>
                          <Check className="h-3 w-3 text-emerald-400" />
                          <span className="text-emerald-400">Copiado</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3 w-3 text-zinc-400" />
                          <span>Copiar ID</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-zinc-400">
                    {googleCert.summary}
                  </p>
                </div>

                {/* Primary + Secondary Verification Links */}
                <div className="relative z-20 mt-6 flex flex-wrap items-center gap-2.5 border-t border-white/[0.07] pt-5">
                  {googleCert.verifyUrl && (
                    <a
                      href={googleCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-obsidian-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                    >
                      <span>{googleCert.verifyLabel}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  )}
                  {googleCert.credlyUrl && (
                    <a
                      href={googleCert.credlyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="surface-l2 inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white whitespace-nowrap shrink-0"
                    >
                      <span>Credly</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                    </a>
                  )}
                </div>
              </div>

              {/* Right Zone: Interactive 8-Module Telemetry Matrix (Fixed Height Inspector — Zero Layout Shift) */}
              <div className="relative z-20 flex flex-col justify-between border-t border-white/[0.07] bg-[#07080B]/75 p-6 sm:p-8 lg:col-span-7 lg:border-l lg:border-t-0">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono-tabular text-[10px] tracking-[0.14em] text-zinc-500">
                      TELEMETRÍA DE MÓDULOS // 01 – 08
                    </span>
                    <span className="font-mono-tabular text-[10px] font-medium text-emerald-400">
                      8 / 8 COMPLETADOS
                    </span>
                  </div>

                  {/* 4x2 Hardware Instrument Grid */}
                  <div
                    role="tablist"
                    aria-label="Inspeccionar módulos del Google AI Professional Certificate"
                    className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {googleCert.modules.map((mod, idx) => {
                      const isSelected = selectedModuleIndex === idx;
                      const shortName = stripModuleNumber(mod.title);
                      return (
                        <button
                          key={mod.title}
                          type="button"
                          role="tab"
                          aria-selected={isSelected}
                          onClick={() => setSelectedModuleIndex(idx)}
                          onMouseEnter={() => setSelectedModuleIndex(idx)}
                          className={`group relative flex flex-col justify-between overflow-hidden rounded-xl border p-3 text-left transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                            isSelected
                              ? 'border-white/[0.2] bg-[#111318] shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                              : 'border-white/[0.06] bg-[#0A0B0E] hover:border-white/[0.13] hover:bg-[#0F1116]'
                          }`}
                        >
                          {/* Active hardware top indicator bar */}
                          <span
                            aria-hidden="true"
                            className={`absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ease-hardware ${
                              isSelected ? 'bg-[#3B82F6] opacity-100' : 'opacity-0'
                            }`}
                          />

                          <div className="flex items-center justify-between gap-2">
                            <span
                              className={`font-mono-tabular text-[11px] font-semibold transition-colors ${
                                isSelected ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            <span
                              className={`h-1.5 w-1.5 rounded-full transition-colors ${
                                isSelected ? 'bg-emerald-400' : 'bg-emerald-400/45'
                              }`}
                              aria-hidden="true"
                            />
                          </div>

                          <span
                            className={`mt-2.5 line-clamp-2 text-[11px] font-medium leading-snug transition-colors ${
                              isSelected ? 'text-zinc-100' : 'text-zinc-400 group-hover:text-zinc-200'
                            }`}
                          >
                            {shortName}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Fixed-Height Telemetry Readout Inspector */}
                <div className="surface-l2 mt-5 flex min-h-[126px] flex-col justify-between rounded-xl p-4 sm:p-5">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.div
                      key={activeModule.title}
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 3 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -3 }}
                      transition={{ duration: 0.18, ease: HARDWARE_EASE }}
                      className="flex h-full flex-col justify-between gap-4"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="font-mono-tabular text-[10px] tracking-[0.12em] text-zinc-500">
                            INSPECTOR DE MÓDULO · COMPLETADO {activeModule.completedAt.toUpperCase()}
                          </p>
                          <h4 className="mt-1 font-display text-base font-bold tracking-tight text-white">
                            {activeModule.title}
                          </h4>
                        </div>

                        <span className="inline-flex shrink-0 items-center gap-1.5 font-mono-tabular text-[10px] font-medium text-emerald-400">
                          <CheckCircle2 className="h-3.5 w-3.5" />
                          <span>Acreditado</span>
                        </span>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.07] pt-3">
                        <div className="flex items-center gap-2">
                          <span className="font-mono-tabular text-[11px] text-zinc-400">
                            ID:{' '}
                            <span className="text-zinc-100">
                              {activeModule.verifyCode ?? googleCert.serialOrId}
                            </span>
                          </span>
                          {activeModule.verifyCode && (
                            <button
                              type="button"
                              onClick={() =>
                                void handleCopyId(
                                  activeModule.verifyCode!,
                                  `mod-${activeModule.verifyCode}`
                                )
                              }
                              className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#0A0B0E] px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white"
                            >
                              {copiedKey === `mod-${activeModule.verifyCode}` ? (
                                <>
                                  <Check className="h-2.5 w-2.5 text-emerald-400" />
                                  <span className="text-emerald-400">Copiado</span>
                                </>
                              ) : (
                                <>
                                  <Copy className="h-2.5 w-2.5 text-zinc-400" />
                                  <span>Copiar ID</span>
                                </>
                              )}
                            </button>
                          )}
                        </div>

                        {activeModule.verifyUrl && (
                          <a
                            href={activeModule.verifyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 font-mono-tabular text-[11px] font-medium text-zinc-200 transition duration-200 ease-hardware hover:text-white whitespace-nowrap"
                          >
                            <span>Verificar en Coursera</span>
                            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                          </a>
                        )}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>
          </SpotlightCard>

          {/* COMPACT HORIZONTAL CREDENTIAL STRIP (12 Cols): Santander Open Academy */}
          <div className="surface-l1 col-span-12 overflow-hidden rounded-2xl">
            <div className="flex flex-col justify-between gap-4 p-5 sm:px-7 sm:py-5 lg:flex-row lg:items-center">
              <div className="flex min-w-0 items-start gap-3.5 sm:items-center">
                <div className="surface-l2 flex h-10 w-10 shrink-0 items-center justify-center rounded-xl">
                  <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400" />
                </div>
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-0.5">
                    <h3 className="font-display text-base font-bold tracking-tight text-white">
                      {santanderCert.title}
                    </h3>
                    <span className="font-mono-tabular text-[10px] font-medium text-emerald-400">
                      {santanderCert.credentialTag}
                    </span>
                  </div>
                  <p className="mt-0.5 font-mono-tabular text-[11px] text-zinc-400">
                    {santanderCert.issuer} · {santanderCert.issuedDate} · 2.0h
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 lg:shrink-0">
                {/* Inline Copyable Santander ID */}
                <div className="surface-l2 inline-flex min-h-[38px] items-center gap-2.5 rounded-xl px-3 py-1.5">
                  <span className="font-mono-tabular text-[11px] text-zinc-200">
                    {santanderCert.serialOrId}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopyId(santanderCert.serialOrId, 'santander-main')}
                    className="inline-flex items-center gap-1 rounded-md border border-white/[0.08] bg-[#0A0B0E] px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {copiedKey === 'santander-main' ? (
                      <>
                        <Check className="h-2.5 w-2.5 text-emerald-400" />
                        <span className="text-emerald-400">Copiado</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-2.5 w-2.5 text-zinc-400" />
                        <span>Copiar ID</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Expandable 3-Modules Toggle */}
                <button
                  type="button"
                  onClick={() => setSantanderExpanded((prev) => !prev)}
                  aria-expanded={santanderExpanded}
                  className="surface-l2 inline-flex min-h-[38px] items-center gap-2 rounded-xl px-3.5 py-1.5 text-xs font-medium text-zinc-200 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                >
                  <span>
                    {santanderExpanded
                      ? 'Ocultar módulos'
                      : `Ver ${santanderCert.modules.length} módulos`}
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ease-hardware ${
                      santanderExpanded ? 'rotate-180' : ''
                    }`}
                  />
                </button>
              </div>
            </div>

            <AnimatePresence initial={false}>
              {santanderExpanded && (
                <motion.div
                  initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                  transition={{ duration: 0.22, ease: HARDWARE_EASE }}
                  className="overflow-hidden border-t border-white/[0.07] bg-[#07080B]/70"
                >
                  <div className="space-y-4 p-5 sm:px-7 sm:py-5">
                    <p className="max-w-3xl text-xs leading-relaxed text-zinc-400">
                      {santanderCert.summary}
                    </p>
                    <div className="grid gap-3 md:grid-cols-3">
                      {santanderCert.modules.map((mod, idx) => (
                        <div
                          key={mod.title}
                          className="surface-l2 flex flex-col justify-between rounded-xl p-3.5"
                        >
                          <div className="flex items-center justify-between">
                            <span className="font-mono-tabular text-[10px] text-zinc-500">
                              MÓDULO 0{idx + 1}
                            </span>
                            <span className="font-mono-tabular text-[10px] text-emerald-400">
                              Aprobado
                            </span>
                          </div>
                          <p className="mt-2 text-xs font-medium leading-snug text-zinc-100">
                            {stripModuleNumber(mod.title)}
                          </p>
                          <p className="mt-2 font-mono-tabular text-[10px] text-zinc-500">
                            {mod.completedAt}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Stack Técnico — 3 Technical Architecture Sheets */}
      <section aria-labelledby="stack-heading" className="space-y-5">
        <div>
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-zinc-500">
            ESPECIFICACIÓN DE CAPAS
          </p>
          <h2
            id="stack-heading"
            className="mt-1 font-display text-xl font-bold tracking-tight text-white"
          >
            Stack Técnico
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Herramientas principales de inteligencia artificial, desarrollo móvil/web y domótica.
          </p>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-3">
          {TECH_STACK_COLUMNS.map((col) => {
            const Icon = col.icon;
            return (
              <SpotlightCard
                key={col.title}
                spotlightColor="rgba(255, 255, 255, 0.04)"
                className="surface-l1 group flex flex-col rounded-2xl"
              >
                {/* Monospace Architecture Layer Bar */}
                <div className="flex items-center justify-between border-b border-white/[0.07] bg-[#0D0F14] px-5 py-2.5">
                  <span className="font-mono-tabular text-[10px] font-medium tracking-[0.12em] text-zinc-400">
                    {col.layerCode}
                  </span>
                  <Icon className="h-3.5 w-3.5 shrink-0 text-zinc-400" />
                </div>

                {/* Restrained Monochrome Studio Strip */}
                <div className="relative h-20 w-full overflow-hidden border-b border-white/[0.07] bg-[#050507]">
                  <img
                    src={col.headerImage}
                    alt={col.title}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover opacity-35 grayscale-[35%] transition duration-300 ease-hardware group-hover:scale-[1.03] group-hover:opacity-45"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/65 to-transparent"
                  />
                  <div className="absolute inset-x-5 bottom-3 z-10">
                    <h3 className="font-display text-base font-bold tracking-tight text-white">
                      {col.title}
                    </h3>
                    <p className="font-mono-tabular text-[10px] text-zinc-400">{col.subtitle}</p>
                  </div>
                </div>

                {/* Hairline-Divided Tool Rows with Specular Hover & Role Mini-Tags */}
                <ul className="relative z-20 flex-1 divide-y divide-white/[0.07]">
                  {col.items.map((item) => (
                    <li
                      key={item.name}
                      className="flex items-start justify-between gap-3 px-5 py-3.5 transition duration-200 ease-hardware hover:bg-white/[0.025] hover:shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-zinc-100">{item.name}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{item.role}</p>
                      </div>
                      <span className="mt-0.5 shrink-0 rounded-md border border-white/[0.08] bg-[#111318] px-2 py-0.5 font-mono-tabular text-[10px] font-medium text-zinc-300">
                        {item.tag}
                      </span>
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            );
          })}
        </div>
      </section>
    </div>
  );
};
