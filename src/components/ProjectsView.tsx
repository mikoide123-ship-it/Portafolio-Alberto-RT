import React, { useMemo, useState, useEffect } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Code2,
  Download,
  Globe,
  LayoutGrid,
  MessageSquare,
  Play,
  Server,
  Table2,
  X,
} from 'lucide-react';
import {
  GCP_CLOUD_HIGHLIGHT,
  PROJECTS,
  buildWhatsAppUrl,
  type ProjectCategory,
  type ProjectItem,
} from '../data/brandData';
import { ProjectPreviewBanner } from './ProjectPreviews';
import { HARDWARE_EASE, KineticTitle, SpotlightCard } from './MotionTypography';

interface ProjectsViewProps {
  onRequestQuoteForProject: (projectTitle: string) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'Todos',
  'Apps & IA',
  'Software & Negocios',
  'Software & Utilidades',
  'Educación',
];

function getStatusBadgeStyle(tone: ProjectItem['statusTone']): {
  badge: string;
  dot: string;
} {
  switch (tone) {
    case 'emerald':
      return {
        badge: 'border-emerald-500/25 bg-emerald-500/[0.08] text-emerald-300',
        dot: 'bg-emerald-400',
      };
    case 'blue':
      return {
        badge: 'border-[#3B82F6]/30 bg-[#3B82F6]/[0.08] text-zinc-200',
        dot: 'bg-[#3B82F6]',
      };
    case 'cyan':
      return {
        badge: 'border-white/[0.1] bg-[#111318] text-zinc-300',
        dot: 'bg-zinc-300',
      };
    case 'indigo':
      return {
        badge: 'border-white/[0.1] bg-[#111318] text-zinc-300',
        dot: 'bg-zinc-400',
      };
    case 'amber':
      return {
        badge: 'border-amber-500/25 bg-amber-500/[0.08] text-amber-200',
        dot: 'bg-amber-400',
      };
  }
}

function getActionIcon(kind: ProjectItem['action']['kind']) {
  switch (kind) {
    case 'playstore':
      return Play;
    case 'apk':
      return Download;
    case 'demo':
      return Globe;
    case 'repo':
      return Code2;
  }
}

export const ProjectsView: React.FC<ProjectsViewProps> = ({ onRequestQuoteForProject }) => {
  const prefersReducedMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('Todos');
  const [displayMode, setDisplayMode] = useState<'grid' | 'table'>('grid');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === 'Todos') return PROJECTS;
    return PROJECTS.filter((p) => p.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <div className="space-y-12">
      {/* Header + Segmented Category Filter + Grid/Table View Switcher */}
      <header className="flex flex-col justify-between gap-6 border-b border-white/[0.07] pb-8">
        <div>
          <p className="font-mono-tabular text-[11px] font-medium tracking-[0.14em] text-zinc-400">
            PORTAFOLIO DE APLICACIONES Y SISTEMAS
          </p>
          <KineticTitle
            as="h1"
            text="Proyectos, Demos & Cloud GCP"
            className="headline-balance mt-2 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.15rem]"
          />
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-zinc-400">
            Soluciones en producción, aplicaciones publicadas en Google Play y plataformas con
            Gemini API. Selecciona cualquier proyecto para inspeccionar su ficha técnica.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Filtrar proyectos por categoría"
            className="surface-l1 inline-flex flex-wrap items-center gap-1 rounded-xl p-1"
          >
            {CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[36px] rounded-lg px-3 py-1.5 font-mono-tabular text-[11px] font-medium transition duration-200 ease-hardware whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                    active
                      ? 'surface-l2 text-white'
                      : 'border border-transparent text-zinc-400 hover:text-zinc-200'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Grid vs Visual Matrix Table Switcher */}
          <div
            role="group"
            aria-label="Modo de visualización"
            className="surface-l1 inline-flex items-center gap-1 rounded-xl p-1"
          >
            <button
              type="button"
              onClick={() => setDisplayMode('grid')}
              aria-pressed={displayMode === 'grid'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-tabular text-[11px] font-medium transition duration-200 ease-hardware whitespace-nowrap shrink-0 ${
                displayMode === 'grid'
                  ? 'surface-l2 text-white'
                  : 'border border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <LayoutGrid className="h-3.5 w-3.5" />
              <span>Tarjetas</span>
            </button>
            <button
              type="button"
              onClick={() => setDisplayMode('table')}
              aria-pressed={displayMode === 'table'}
              className={`inline-flex min-h-[36px] items-center gap-1.5 rounded-lg px-3 py-1.5 font-mono-tabular text-[11px] font-medium transition duration-200 ease-hardware whitespace-nowrap shrink-0 ${
                displayMode === 'table'
                  ? 'surface-l2 text-white'
                  : 'border border-transparent text-zinc-400 hover:text-zinc-200'
              }`}
            >
              <Table2 className="h-3.5 w-3.5" />
              <span>Matriz</span>
            </button>
          </div>
        </div>
      </header>

      {/* Projects Grid OR Visual Matrix Table */}
      {filteredProjects.length === 0 ? (
        <div className="surface-l1 rounded-2xl p-12 text-center">
          <p className="text-sm text-zinc-300">
            No hay proyectos registrados en esta categoría por el momento.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory('Todos')}
            className="surface-l2 mt-4 rounded-xl px-4 py-2 text-xs font-medium text-white hover:border-white/[0.16]"
          >
            Mostrar todos los proyectos
          </button>
        </div>
      ) : displayMode === 'grid' ? (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {filteredProjects.map((project, idx) => {
            const Icon = project.icon;
            const statusStyle = getStatusBadgeStyle(project.statusTone);
            return (
              <motion.div
                key={project.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.22,
                  delay: idx * 0.03,
                  ease: HARDWARE_EASE,
                }}
              >
                <SpotlightCard
                  spotlightColor="rgba(255, 255, 255, 0.045)"
                  className="surface-l1 h-full rounded-2xl transition duration-200 ease-hardware hover:border-white/[0.16]"
                >
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="group flex h-full w-full flex-col justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    <div className="w-full">
                      {/* Panoramic Custom Studio Photography + SVG HUD Header */}
                      <ProjectPreviewBanner
                        previewId={project.id}
                        title={project.title}
                        backdropImage={project.backdropImage}
                        previewImage={project.previewImage}
                        heightClass="h-40 sm:h-42"
                      />

                      <div className="px-6 pb-2 pt-5">
                        <div className="flex items-center justify-between gap-3">
                          <div className="font-mono-tabular flex items-center gap-2 text-[11px] text-zinc-500">
                            <span>{project.category}</span>
                            <span aria-hidden="true">·</span>
                            <span>{project.year}</span>
                          </div>
                          <Icon className="h-4 w-4 shrink-0 text-zinc-500 transition-colors duration-200 group-hover:text-zinc-200" />
                        </div>

                        <h2 className="mt-3 font-display text-[1.15rem] font-bold leading-snug tracking-tight text-white">
                          {project.title}
                        </h2>

                        <div className="mt-2.5">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium ${statusStyle.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusStyle.dot}`}
                              aria-hidden="true"
                            />
                            <span>{project.status}</span>
                          </span>
                        </div>

                        <p className="mt-3.5 text-sm leading-relaxed text-zinc-400">
                          {project.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="mt-5 w-full border-t border-white/[0.07] px-6 py-4">
                      <p className="truncate font-mono-tabular text-[11px] text-zinc-500">
                        {project.stack.join(' · ')}
                      </p>
                      <div className="mt-3 flex items-center justify-between text-xs font-medium">
                        <span className="font-mono-tabular text-[11px] text-zinc-500">
                          Ficha técnica
                        </span>
                        <span className="inline-flex items-center gap-1 text-zinc-200 transition duration-200 ease-hardware group-hover:text-white">
                          <span>Inspeccionar</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white" />
                        </span>
                      </div>
                    </div>
                  </button>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      ) : (
        /* Visual Technical Matrix Table */
        <div className="surface-l1 overflow-hidden rounded-2xl">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-white/[0.07] bg-[#07080B] font-mono-tabular text-[10px] font-medium tracking-[0.08em] text-zinc-500">
                  <th className="py-3.5 pl-6 pr-4">PROYECTO &amp; VISUAL</th>
                  <th className="px-4 py-3.5">CATEGORÍA</th>
                  <th className="px-4 py-3.5">STACK PRINCIPAL</th>
                  <th className="px-4 py-3.5">ESTADO</th>
                  <th className="py-3.5 pl-4 pr-6 text-right">FICHA</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredProjects.map((project) => {
                  const statusStyle = getStatusBadgeStyle(project.statusTone);
                  return (
                    <tr
                      key={project.id}
                      onClick={() => setSelectedProject(project)}
                      className="group cursor-pointer transition duration-200 ease-hardware hover:bg-white/[0.025]"
                    >
                      <td className="py-4 pl-6 pr-4">
                        <div className="flex items-center gap-4">
                          <div className="relative h-12 w-20 shrink-0 overflow-hidden rounded-lg border border-white/[0.09] bg-[#050507]">
                            <img
                              src={project.previewImage || project.backdropImage}
                              alt={project.title}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover transition duration-200 ease-hardware group-hover:scale-105"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"
                            />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-sm font-bold tracking-tight text-white">
                              {project.title}
                            </p>
                            <p className="mt-0.5 line-clamp-1 max-w-xs text-xs text-zinc-400">
                              {project.shortDescription}
                            </p>
                          </div>
                        </div>
                      </td>
                      <td className="px-4 py-4 font-mono-tabular text-[11px] text-zinc-300 whitespace-nowrap">
                        {project.category} · {project.year}
                      </td>
                      <td className="px-4 py-4 font-mono-tabular text-[11px] text-zinc-400">
                        {project.stack.slice(0, 3).join(' · ')}
                      </td>
                      <td className="px-4 py-4 whitespace-nowrap">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium ${statusStyle.badge}`}
                        >
                          <span
                            className={`h-1.5 w-1.5 shrink-0 rounded-full ${statusStyle.dot}`}
                            aria-hidden="true"
                          />
                          <span>{project.status}</span>
                        </span>
                      </td>
                      <td className="py-4 pl-4 pr-6 text-right whitespace-nowrap">
                        <span className="inline-flex items-center gap-1 text-xs font-medium text-zinc-300 transition group-hover:text-white">
                          <span>Inspeccionar</span>
                          <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400 group-hover:text-white" />
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Horizontal Cloud Engineering Highlight Banner (GCP) */}
      <SpotlightCard
        spotlightColor="rgba(255, 255, 255, 0.045)"
        className="surface-l1 group rounded-2xl"
      >
        <section aria-labelledby="gcp-banner-heading">
          <ProjectPreviewBanner
            previewId="gcp-station"
            title={GCP_CLOUD_HIGHLIGHT.title}
            backdropImage={GCP_CLOUD_HIGHLIGHT.backdropImage}
            previewImage={GCP_CLOUD_HIGHLIGHT.previewImage}
            heightClass="h-44 sm:h-48"
          />

          <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 font-mono-tabular text-[11px] font-medium text-zinc-400">
                <Server className="h-4 w-4 shrink-0 text-zinc-300" />
                <span>{GCP_CLOUD_HIGHLIGHT.eyebrow}</span>
              </div>

              <div className="mt-3 flex flex-wrap items-center gap-3">
                <h2
                  id="gcp-banner-heading"
                  className="headline-balance font-display text-2xl font-extrabold tracking-tight text-white"
                >
                  {GCP_CLOUD_HIGHLIGHT.title}
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/[0.08] px-2.5 py-0.5 font-mono-tabular text-[11px] font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>Online · 2026</span>
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {GCP_CLOUD_HIGHLIGHT.description}
              </p>

              <p className="mt-5 font-mono-tabular text-xs text-zinc-500">
                {GCP_CLOUD_HIGHLIGHT.capabilities.join('  /  ')}
              </p>
            </div>

            <div className="border-t border-white/[0.07] pt-6 lg:col-span-5 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="flex items-center justify-between">
                <p className="font-mono-tabular text-xs font-medium text-zinc-400">
                  Especificación de entorno
                </p>
                <span className="font-mono-tabular text-[10px] text-zinc-300">Compute Engine</span>
              </div>

              {/* Clean monochrome + verified semantic pipeline bar */}
              <div aria-hidden="true" className="mt-3 grid grid-cols-3 gap-1.5">
                <div className="h-1 rounded-full bg-zinc-200" />
                <div className="h-1 rounded-full bg-zinc-500" />
                <div className="h-1 rounded-full bg-emerald-400" />
              </div>

              <dl className="mt-4 divide-y divide-white/[0.07] text-xs">
                {GCP_CLOUD_HIGHLIGHT.specs.map((spec) => (
                  <div
                    key={spec.key}
                    className="flex items-baseline justify-between gap-4 py-2.5 first:pt-0 last:pb-0"
                  >
                    <dt className="text-zinc-500">{spec.key}</dt>
                    <dd className="font-mono-tabular text-right text-zinc-200">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>
      </SpotlightCard>

      {/* Technical Project Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="surface-l1 relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border-white/[0.11]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Preview Banner inside Modal */}
            <div className="relative">
              <ProjectPreviewBanner
                previewId={selectedProject.id}
                title={selectedProject.title}
                backdropImage={selectedProject.backdropImage}
                previewImage={selectedProject.previewImage}
                heightClass="h-40 sm:h-44"
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Cerrar ficha técnica"
                className="surface-l2 absolute right-4 top-4 z-30 flex h-10 w-10 items-center justify-center rounded-xl text-zinc-300 backdrop-blur-md transition duration-200 ease-hardware hover:border-white/[0.2] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="px-6 pb-6 pt-2 sm:px-8 sm:pb-8">
              {/* Modal Title */}
              <div className="border-b border-white/[0.07] pb-5">
                <p className="font-mono-tabular text-[11px] text-zinc-400">
                  <span>{selectedProject.category}</span>
                  <span aria-hidden="true"> · </span>
                  <span>{selectedProject.year}</span>
                </p>
                <h2
                  id="modal-project-title"
                  className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-white"
                >
                  {selectedProject.title}
                </h2>
              </div>

              {/* 4 Clean Hairline-Separated Technical Sections */}
              <div className="divide-y divide-white/[0.07]">
                <section className="py-5">
                  <h3 className="font-mono-tabular text-[11px] font-medium tracking-[0.1em] text-zinc-400">
                    01 // RESUMEN
                  </h3>
                  <p className="mt-2 text-sm font-medium text-white">
                    {selectedProject.shortDescription}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {selectedProject.fullDescription}
                  </p>
                </section>

                <section className="py-5">
                  <h3 className="font-mono-tabular text-[11px] font-medium tracking-[0.1em] text-zinc-400">
                    02 // ARQUITECTURA Y STACK
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                    {selectedProject.architectureSummary}
                  </p>
                  <p className="mt-3 font-mono-tabular text-xs text-zinc-200">
                    {selectedProject.stack.join('  ·  ')}
                  </p>
                </section>

                <section className="py-5">
                  <h3 className="font-mono-tabular text-[11px] font-medium tracking-[0.1em] text-zinc-400">
                    03 // FUNCIONALIDADES CLAVE
                  </h3>
                  <ul className="mt-3 space-y-2.5">
                    {selectedProject.keyFeatures.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </section>

                <section className="flex flex-wrap items-center justify-between gap-4 py-5">
                  <div>
                    <h3 className="font-mono-tabular text-[11px] font-medium tracking-[0.1em] text-zinc-400">
                      04 // ESTADO ACTUAL
                    </h3>
                    {(() => {
                      const modalStatusStyle = getStatusBadgeStyle(selectedProject.statusTone);
                      return (
                        <div className="mt-2">
                          <span
                            className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono-tabular text-xs font-medium ${modalStatusStyle.badge}`}
                          >
                            <span
                              className={`h-1.5 w-1.5 shrink-0 rounded-full ${modalStatusStyle.dot}`}
                              aria-hidden="true"
                            />
                            <span>{selectedProject.status}</span>
                          </span>
                        </div>
                      );
                    })()}
                  </div>

                  {(() => {
                    const hasPublicUrl = Boolean(selectedProject.action.publicUrl?.trim());
                    const ActionIcon = hasPublicUrl
                      ? getActionIcon(selectedProject.action.kind)
                      : MessageSquare;
                    const href = hasPublicUrl
                      ? selectedProject.action.publicUrl!
                      : buildWhatsAppUrl(selectedProject.action.requestContext);
                    const label = hasPublicUrl
                      ? selectedProject.action.publicLabel
                      : selectedProject.action.requestLabel;

                    return (
                      <a
                        href={href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="surface-l2 inline-flex min-h-[40px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-zinc-100 transition duration-200 ease-hardware hover:border-white/[0.2] hover:text-white whitespace-nowrap shrink-0"
                      >
                        <ActionIcon className="h-3.5 w-3.5 text-zinc-300" />
                        <span>{label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-zinc-400" />
                      </a>
                    );
                  })()}
                </section>
              </div>

              {/* Modal Footer */}
              <div className="flex flex-wrap items-center justify-end gap-3 border-t border-white/[0.07] pt-5">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="surface-l2 min-h-[40px] rounded-xl px-4 py-2 text-xs font-medium text-zinc-300 transition duration-200 ease-hardware hover:border-white/[0.16] hover:text-white"
                >
                  Cerrar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    const title = selectedProject.title;
                    setSelectedProject(null);
                    onRequestQuoteForProject(title);
                  }}
                  className="btn-obsidian-primary inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0"
                >
                  <span>Cotizar solución similar</span>
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
