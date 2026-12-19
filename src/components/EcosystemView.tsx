import React, { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Home, Sparkles } from 'lucide-react';
import {
  BRAND_ASSETS,
  BRAND_LINKS,
  ECOSYSTEM_DISTRIBUTION,
  ECOSYSTEM_METRICS,
  HERO_SPECIALTIES,
  VISUAL_MATRIX_ROWS,
  type ServiceType,
  type ViewId,
} from '../data/brandData';
import { GoogleSignatureDots, RtBrandMark } from './BrandVisuals';
import {
  AnimatedStatNumber,
  HARDWARE_EASE,
  KineticBrandWordmark,
  KineticSpecialtyTicker,
  KineticTitle,
  SpotlightCard,
} from './MotionTypography';

interface EcosystemViewProps {
  onNavigate: (view: ViewId) => void;
  onStartQuote: (service: ServiceType) => void;
}

function getToneDot(tone: 'emerald' | 'blue' | 'cyan' | 'indigo' | 'amber'): string {
  switch (tone) {
    case 'emerald':
      return 'bg-emerald-400 text-emerald-400';
    case 'blue':
      return 'bg-[#3B82F6] text-zinc-200';
    case 'cyan':
      return 'bg-zinc-300 text-zinc-300';
    case 'indigo':
      return 'bg-zinc-400 text-zinc-300';
    case 'amber':
      return 'bg-amber-400 text-zinc-300';
  }
}

export const EcosystemView: React.FC<EcosystemViewProps> = ({ onNavigate, onStartQuote }) => {
  const prefersReducedMotion = useReducedMotion();
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [auraImgFailed, setAuraImgFailed] = useState(false);
  const [editorialImgFailed, setEditorialImgFailed] = useState(false);
  const [activeDomainId, setActiveDomainId] = useState<string>(ECOSYSTEM_DISTRIBUTION[0].id);

  const activeDomain =
    ECOSYSTEM_DISTRIBUTION.find((d) => d.id === activeDomainId) ?? ECOSYSTEM_DISTRIBUTION[0];

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Dark Interactive Hero Banner (AI Chip + Cloud + Smart Home) */}
      <SpotlightCard
        spotlightColor="rgba(255, 255, 255, 0.045)"
        className="surface-l1 rounded-2xl bg-[#04060B]"
      >
        <section className="relative overflow-hidden">
          {/* Desktop full-bleed background artwork anchored to the right */}
          {!editorialImgFailed && (
            <img
              src={BRAND_ASSETS.heroSmartAiBanner}
              alt="Chip de Inteligencia Artificial conectado a la nube y espacio inteligente Aura"
              referrerPolicy="no-referrer"
              onError={() => setEditorialImgFailed(true)}
              className="pointer-events-none absolute inset-0 hidden h-full w-full object-cover object-right lg:block"
            />
          )}
          {/* Desktop smooth directional obsidian blend keeping left copy 100% crisp */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#04060B] via-[#04060B]/92 via-45% to-transparent lg:block"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-20 bg-gradient-to-t from-[#04060B]/85 to-transparent lg:block"
          />

          <div className="relative z-10 px-6 pb-4 pt-7 sm:px-10 sm:pt-10 lg:px-12 lg:py-14">
            <div className="max-w-xl lg:max-w-[52%]">
              {/* Signature Status Kicker */}
              <div className="inline-flex items-center gap-2">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400" aria-hidden="true" />
                <span className="font-mono-tabular text-[11px] font-medium tracking-[0.16em] text-zinc-300 sm:text-xs">
                  DIGITAL INNOVATION &amp; AI
                </span>
              </div>

              {/* Flagship Kinetic Display Headline */}
              <KineticBrandWordmark
                text="Alberto RT"
                className="headline-balance mt-3.5 font-display text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-[3.55rem] lg:leading-[1.04]"
              />

              {/* Direct Impact Subtitle */}
              <p className="mt-3 max-w-md text-lg font-medium leading-snug text-zinc-200 sm:text-xl">
                Apps con IA, Cloud y Espacios Inteligentes.
              </p>

              {/* Kinetic Specialty Ticker */}
              <KineticSpecialtyTicker items={HERO_SPECIALTIES} />

              {/* Real Interactive Buttons */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onStartQuote('ai-app')}
                  className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-full border border-emerald-300/35 bg-[#34F5C5] px-6 py-2.5 text-sm font-bold text-[#041219] shadow-[inset_0_1px_0_rgba(255,255,255,0.45)] transition duration-200 ease-hardware hover:bg-[#5CF8D1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#34F5C5] focus-visible:ring-offset-2 focus-visible:ring-offset-[#04060B] whitespace-nowrap shrink-0"
                >
                  <span>Cotizar ahora</span>
                </button>

                <button
                  type="button"
                  onClick={() => onNavigate('proyectos')}
                  className="surface-l2 group inline-flex min-h-[42px] items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold text-zinc-100 backdrop-blur-sm transition duration-200 ease-hardware hover:border-white/[0.2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] whitespace-nowrap shrink-0 sm:text-[13px]"
                >
                  <span>Explorar proyectos</span>
                  <ArrowDown className="h-3.5 w-3.5 text-zinc-400 transition-transform duration-200 ease-hardware group-hover:translate-y-0.5 group-hover:text-white" />
                </button>

                <a
                  href={BRAND_LINKS.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-zinc-400 transition duration-200 ease-hardware hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] whitespace-nowrap shrink-0"
                >
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Quiet founder attribution + Google 4 micro-dots */}
              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                <RtBrandMark className="h-5 w-7 shrink-0 opacity-90" />
                <span>Jose Alberto Rodríguez Téllez · Creador y Fundador</span>
                <span className="hidden sm:inline text-zinc-600" aria-hidden="true">
                  ·
                </span>
                <GoogleSignatureDots size="sm" />
              </div>
            </div>
          </div>

          {/* Mobile & Tablet Clean Dedicated Visual Showcase (zero text overlap) */}
          {!editorialImgFailed && (
            <div className="relative h-56 w-full overflow-hidden sm:h-72 lg:hidden">
              <img
                src={BRAND_ASSETS.heroSmartAiBanner}
                alt="Arquitectura holográfica de IA, Cloud y Espacio Inteligente Aura"
                referrerPolicy="no-referrer"
                onError={() => setEditorialImgFailed(true)}
                className="h-full w-full object-cover object-[86%_center] sm:object-[80%_center]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-[#04060B] via-[#04060B]/60 to-transparent"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-[#04060B] to-transparent"
              />
            </div>
          )}
        </section>
      </SpotlightCard>

      {/* Full-Width 4-Column Kinetic KPI Strip */}
      <section
        aria-label="Métricas del ecosistema"
        className="surface-l1 grid grid-cols-2 divide-y divide-white/[0.07] rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        {ECOSYSTEM_METRICS.map((metric, metricIdx) => (
          <div key={metric.label} className="flex flex-col justify-between p-5 sm:p-6">
            <div className="flex items-start justify-between gap-2">
              <p className="font-mono-tabular text-[11px] font-medium text-zinc-400">
                {metric.label}
              </p>
              {/* Miniature architectural bar micro-graph (monochrome + white peak) */}
              <div aria-hidden="true" className="flex h-5 items-end gap-[3px] pt-0.5">
                {metric.bars.map((heightPct, barIdx) => (
                  <motion.span
                    key={barIdx}
                    className="w-[3px] rounded-full"
                    style={{
                      backgroundColor:
                        barIdx === metric.bars.length - 1
                          ? '#E4E4E7'
                          : 'rgba(161, 161, 170, 0.22)',
                    }}
                    initial={
                      prefersReducedMotion
                        ? { height: `${heightPct}%` }
                        : { height: '15%', opacity: 0.4 }
                    }
                    animate={{ height: `${heightPct}%`, opacity: 1 }}
                    transition={{
                      duration: 0.24,
                      delay: 0.04 * metricIdx + 0.02 * barIdx,
                      ease: HARDWARE_EASE,
                    }}
                  />
                ))}
              </div>
            </div>

            <div className="mt-2.5">
              <p className="font-mono-tabular text-2xl font-medium tracking-tight text-white sm:text-3xl">
                <AnimatedStatNumber value={metric.value} />
              </p>
              <p className="mt-1 text-xs text-zinc-500">{metric.detail}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Interactive Domain Graph + Visual Systems Matrix Table */}
      <section aria-labelledby="ecosystem-matrix-heading" className="space-y-5">
        <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
          <div>
            <p className="font-mono-tabular text-[10px] font-medium tracking-[0.14em] text-zinc-500">
              PANORAMA DE INGENIERÍA // 2026
            </p>
            <KineticTitle
              as="h2"
              text="Arquitectura y Matriz del Ecosistema"
              className="headline-balance mt-1 font-display text-2xl font-bold tracking-tight text-white"
            />
          </div>
          <p className="max-w-md text-xs leading-relaxed text-zinc-400 sm:text-right">
            Selecciona una línea en la gráfica para resaltar los sistemas correspondientes en la
            tabla visual.
          </p>
        </div>

        <div className="grid gap-5 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Interactive Domain Graph */}
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.04)"
            className="surface-l1 flex flex-col justify-between rounded-2xl lg:col-span-5"
          >
            {/* Visual Top Spotlight Header showing selected domain's bespoke art */}
            <div className="relative h-36 w-full overflow-hidden border-b border-white/[0.07] bg-[#050507]">
              <img
                key={activeDomain.thumbnail}
                src={activeDomain.thumbnail}
                alt={activeDomain.label}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover opacity-45 grayscale-[25%] transition duration-300 ease-hardware"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/60 to-[#050507]/35"
              />
              <div className="absolute inset-x-5 bottom-4 z-10 flex items-end justify-between gap-3">
                <div className="min-w-0">
                  <p className="font-mono-tabular text-[10px] tracking-[0.12em] text-zinc-400">
                    DOMINIO SELECCIONADO
                  </p>
                  <h3 className="truncate font-display text-lg font-bold tracking-tight text-white">
                    {activeDomain.label}
                  </h3>
                </div>
                <span className="surface-l2 font-mono-tabular shrink-0 rounded-md px-2.5 py-1 text-[11px] font-medium text-zinc-200">
                  {activeDomain.countLabel}
                </span>
              </div>
            </div>

            {/* Interactive Proportional Bar Chart */}
            <div className="relative z-20 flex flex-1 flex-col justify-between p-5 sm:p-6">
              <div className="space-y-2.5" role="listbox" aria-label="Distribución por dominio">
                {ECOSYSTEM_DISTRIBUTION.map((domain, idx) => {
                  const isActive = domain.id === activeDomainId;
                  return (
                    <button
                      key={domain.id}
                      type="button"
                      role="option"
                      aria-selected={isActive}
                      onMouseEnter={() => setActiveDomainId(domain.id)}
                      onClick={() => setActiveDomainId(domain.id)}
                      className={`group block w-full rounded-xl border px-3.5 py-2.5 text-left transition duration-200 ease-hardware focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                        isActive
                          ? 'surface-l2 border-white/[0.16]'
                          : 'border-transparent bg-transparent hover:border-white/[0.08] hover:bg-white/[0.02]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex min-w-0 items-center gap-2.5">
                          <img
                            src={domain.thumbnail}
                            alt=""
                            aria-hidden="true"
                            referrerPolicy="no-referrer"
                            className="h-6 w-9 shrink-0 rounded object-cover opacity-80 ring-1 ring-white/[0.1]"
                          />
                          <span className="truncate text-xs font-medium text-zinc-100">
                            {domain.label}
                          </span>
                        </div>
                        <span className="font-mono-tabular shrink-0 text-[11px] text-zinc-400">
                          {domain.countLabel}
                        </span>
                      </div>

                      <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                        <motion.div
                          className={`h-full rounded-full transition-colors duration-200 ${
                            isActive ? 'bg-white' : 'bg-zinc-500/70'
                          }`}
                          initial={
                            prefersReducedMotion
                              ? { width: `${domain.ratio}%` }
                              : { width: '0%' }
                          }
                          animate={{ width: `${domain.ratio}%` }}
                          transition={{
                            duration: 0.24,
                            delay: idx * 0.03,
                            ease: HARDWARE_EASE,
                          }}
                        />
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="mt-5 border-t border-white/[0.07] pt-4">
                <p className="font-mono-tabular text-[11px] text-zinc-200">
                  {activeDomain.systems}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-400">
                  {activeDomain.detail}
                </p>
              </div>
            </div>
          </SpotlightCard>

          {/* Right: Bespoke Visual Systems Matrix Table */}
          <div className="surface-l1 flex flex-col justify-between overflow-hidden rounded-2xl lg:col-span-7">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-5 py-4 sm:px-6">
              <div>
                <h3 className="font-display text-base font-bold tracking-tight text-white">
                  Tabla Visual de Sistemas Activos
                </h3>
                <p className="mt-0.5 text-xs text-zinc-400">
                  Hardware, aplicaciones e infraestructura en operación
                </p>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('proyectos')}
                className="font-mono-tabular inline-flex items-center gap-1 text-[11px] font-medium text-zinc-300 transition duration-200 ease-hardware hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Ver todos</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-[520px] border-collapse text-left">
                <thead>
                  <tr className="border-b border-white/[0.07] bg-[#07080B] font-mono-tabular text-[10px] font-medium tracking-[0.08em] text-zinc-500">
                    <th className="py-3 pl-5 pr-3 sm:pl-6">SISTEMA</th>
                    <th className="px-3 py-3">DOMINIO</th>
                    <th className="px-3 py-3">PLATAFORMA</th>
                    <th className="py-3 pl-3 pr-5 text-right sm:pr-6">ESTADO</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {VISUAL_MATRIX_ROWS.map((row) => {
                    const isHighlighted = row.domainId === activeDomainId;
                    const toneClasses = getToneDot(row.statusTone);
                    const [dotBg, textColor] = toneClasses.split(' ');
                    return (
                      <tr
                        key={row.id}
                        onMouseEnter={() => setActiveDomainId(row.domainId)}
                        onClick={() => {
                          if (row.servicePreset) {
                            onStartQuote(row.servicePreset);
                          } else {
                            onNavigate(row.targetView);
                          }
                        }}
                        className={`group cursor-pointer transition duration-200 ease-hardware ${
                          isHighlighted
                            ? 'bg-[#111318]'
                            : 'hover:bg-white/[0.025]'
                        }`}
                      >
                        <td className="py-3 pl-5 pr-3 sm:pl-6">
                          <div className="flex items-center gap-3">
                            <div className="relative h-9 w-14 shrink-0 overflow-hidden rounded-lg border border-white/[0.09] bg-[#050507]">
                              <img
                                src={row.thumbnail}
                                alt={row.name}
                                referrerPolicy="no-referrer"
                                className="h-full w-full object-cover transition duration-200 ease-hardware group-hover:scale-105"
                              />
                              <div
                                aria-hidden="true"
                                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/35 to-transparent"
                              />
                            </div>
                            <span className="font-display text-sm font-bold tracking-tight text-white">
                              {row.name}
                            </span>
                          </div>
                        </td>
                        <td className="px-3 py-3 font-mono-tabular text-[11px] text-zinc-400">
                          {row.domain}
                        </td>
                        <td className="px-3 py-3 font-mono-tabular text-[11px] text-zinc-300">
                          {row.platform}
                        </td>
                        <td className="py-3 pl-3 pr-5 text-right sm:pr-6">
                          <span
                            className={`inline-flex items-center gap-1.5 font-mono-tabular text-[11px] font-medium ${textColor}`}
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${dotBg}`} aria-hidden="true" />
                            <span>{row.status}</span>
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#07080B] px-5 py-3 text-[11px] text-zinc-500 sm:px-6">
              <span className="font-mono-tabular">6 sistemas integrados · Edición 2026</span>
              <span className="hidden sm:inline">Haz clic en cualquier fila para inspeccionar</span>
            </div>
          </div>
        </div>
      </section>

      {/* Ecosystem Pillars (Equal-Height Bento) */}
      <section aria-labelledby="ecosystem-pillars-heading" className="space-y-5">
        <div>
          <p className="font-mono-tabular text-[10px] tracking-[0.14em] text-zinc-500">
            DIVISIONES OPERATIVAS
          </p>
          <h2
            id="ecosystem-pillars-heading"
            className="headline-balance mt-1 font-display text-2xl font-bold tracking-tight text-white"
          >
            Pilares del Ecosistema
          </h2>
          <p className="mt-1.5 max-w-2xl text-sm text-zinc-400">
            Dos divisiones complementarias que integran ingeniería de software con IA y espacios
            físicos automatizados.
          </p>
        </div>

        <div className="grid items-stretch gap-5 md:grid-cols-2">
          {/* Pilar 1: Digital Innovation & AI Solutions */}
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.045)"
            className="surface-l1 group flex flex-col justify-between rounded-2xl transition duration-200 ease-hardware hover:border-white/[0.15]"
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.07] bg-[#050507]">
                {!heroImgFailed ? (
                  <img
                    src={BRAND_ASSETS.heroNeural}
                    alt="Digital Innovation & AI Solutions"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="h-full w-full object-cover opacity-75 transition duration-300 ease-hardware group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#0A0B0E]" />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-zinc-200">
                  <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] font-medium">
                    <Sparkles className="h-4 w-4 text-zinc-200" />
                    <span>Software e Inteligencia Artificial</span>
                  </span>
                  <span className="font-mono-tabular text-[11px] text-zinc-400">Desde 2024</span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  Digital Innovation &amp; AI Solutions
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Desarrollo de aplicaciones con IA, automatización de procesos operativos,
                  prototipado rápido y soluciones digitales a medida diseñadas para producción.
                </p>

                <p className="mt-5 font-mono-tabular text-[11px] text-zinc-500">
                  Apps con IA <span aria-hidden="true">·</span> Automatización{' '}
                  <span aria-hidden="true">·</span> Prototipado rápido{' '}
                  <span aria-hidden="true">·</span> Software a medida
                </p>
              </div>
            </div>

            <div className="relative z-20 flex items-center justify-between border-t border-white/[0.07] px-6 py-4 sm:px-7">
              <span className="font-mono-tabular text-[11px] text-zinc-500">
                Google AI Studio · Gemini · Kotlin · React
              </span>
              <button
                type="button"
                onClick={() => onNavigate('proyectos')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 transition duration-200 ease-hardware hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Ver portafolio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </SpotlightCard>

          {/* Pilar 2: Aura Smart Spaces by. RT */}
          <SpotlightCard
            spotlightColor="rgba(255, 255, 255, 0.045)"
            className="surface-l1 group flex flex-col justify-between rounded-2xl transition duration-200 ease-hardware hover:border-white/[0.15]"
          >
            <div>
              <div className="relative h-44 w-full overflow-hidden border-b border-white/[0.07] bg-[#050507]">
                {!auraImgFailed ? (
                  <img
                    src={BRAND_ASSETS.auraSmartSpace}
                    alt="Interior arquitectónico inteligente de Aura Smart Spaces by. RT"
                    referrerPolicy="no-referrer"
                    onError={() => setAuraImgFailed(true)}
                    className="h-full w-full object-cover opacity-80 transition duration-300 ease-hardware group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="h-full w-full bg-[#0A0B0E]" />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/35 to-transparent"
                />
                <div className="absolute bottom-4 left-6 right-6 flex items-center justify-between text-xs text-zinc-200">
                  <span className="inline-flex items-center gap-2 font-mono-tabular text-[11px] font-medium">
                    <Home className="h-4 w-4 text-zinc-200" />
                    <span>Domótica y Seguridad</span>
                  </span>
                  <span className="font-mono-tabular text-[11px] text-zinc-400">
                    IP / LAN · Smart Home
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <h3 className="font-display text-xl font-bold tracking-tight text-white">
                  Aura Smart Spaces by. RT
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-zinc-400">
                  Diseño e instalación de domótica, hogares inteligentes y sistemas de seguridad
                  IP/LAN con redes locales estables, escenas automatizadas y control unificado.
                </p>

                <p className="mt-5 font-mono-tabular text-[11px] text-zinc-500">
                  Domótica integral <span aria-hidden="true">·</span> Ecosistemas Alexa{' '}
                  <span aria-hidden="true">·</span> Cámaras IP/LAN{' '}
                  <span aria-hidden="true">·</span> Infraestructura local
                </p>
              </div>
            </div>

            <div className="relative z-20 flex items-center justify-between border-t border-white/[0.07] px-6 py-4 sm:px-7">
              <span className="font-mono-tabular text-[11px] text-zinc-500">
                Diseño residencial · Seguridad IP · Redes
              </span>
              <button
                type="button"
                onClick={() => onStartQuote('aura-domotica')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-zinc-200 transition duration-200 ease-hardware hover:text-white whitespace-nowrap shrink-0"
              >
                <span>Cotizar espacio</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </SpotlightCard>
        </div>
      </section>
    </div>
  );
};
