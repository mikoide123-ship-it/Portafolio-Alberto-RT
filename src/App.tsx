import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Compass,
  FolderGit2,
  Layers,
  QrCode,
} from 'lucide-react';
import {
  BRAND_LINKS,
  type ScopeLevel,
  type ServiceType,
  type ViewId,
} from './data/brandData';
import { RtBrandMark } from './components/BrandVisuals';
import { EcosystemView } from './components/EcosystemView';
import { ProjectsView } from './components/ProjectsView';
import { CredentialsView } from './components/CredentialsView';
import { ConnectView } from './components/ConnectView';
import { HydrogenAssistant } from './components/HydrogenAssistant';

interface NavItem {
  id: ViewId;
  label: string;
  shortLabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'inicio', label: 'Inicio', shortLabel: 'Inicio', icon: Compass },
  { id: 'proyectos', label: 'Proyectos & GCP', shortLabel: 'Proyectos', icon: FolderGit2 },
  { id: 'stack', label: 'Certificaciones', shortLabel: 'Certs & Stack', icon: Layers },
  { id: 'conectar', label: 'Cotizar & ID', shortLabel: 'Cotizar & ID', icon: QrCode },
];

export default function App() {
  const [activeView, setActiveView] = useState<ViewId>('inicio');
  const [viewKey, setViewKey] = useState(0);

  // Guided quote state lifted so Ecosystem/Projects can prefill seamlessly
  const [quoteStep, setQuoteStep] = useState<1 | 2 | 3>(1);
  const [selectedService, setSelectedService] = useState<ServiceType>('ai-app');
  const [selectedScope, setSelectedScope] = useState<ScopeLevel>('profesional');
  const [clientNote, setClientNote] = useState('');

  // Global copy toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = setTimeout(() => setToastMessage(null), 2600);
    return () => clearTimeout(timer);
  }, [toastMessage]);

  const navigateTo = (view: ViewId) => {
    if (view === activeView) return;
    setActiveView(view);
    setViewKey((prev) => prev + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleStartQuote = (service: ServiceType) => {
    setSelectedService(service);
    setQuoteStep(1);
    navigateTo('conectar');
  };

  const handleRequestQuoteForProject = (projectTitle: string) => {
    setSelectedService('ai-app');
    setClientNote(`Consulta sobre solución similar a ${projectTitle}`);
    setQuoteStep(2);
    navigateTo('conectar');
  };

  const handleCopy = async (text: string, label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setToastMessage(label);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setToastMessage(label);
    }
  };

  const currentNav = NAV_ITEMS.find((item) => item.id === activeView)!;

  return (
    <div className="min-h-screen bg-[#050507] text-[#F4F6FA]">
      {/* Fixed Minimalist Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-[256px] flex-col border-r border-white/[0.07] bg-[#050507] lg:flex">
        <div className="flex h-16 items-center gap-3 border-b border-white/[0.07] px-6">
          <RtBrandMark className="h-7 w-9 shrink-0" />
          <span className="font-display text-sm font-semibold tracking-tight text-white whitespace-nowrap shrink-0">
            Alberto RT
          </span>
        </div>

        <nav
          aria-label="Navegación principal"
          className="flex-1 space-y-1 px-3 py-6"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[42px] w-full items-center gap-3 rounded-xl px-3.5 py-2 text-left text-sm font-medium transition duration-200 ease-hardware whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                  active
                    ? 'surface-l2 text-white'
                    : 'border border-transparent text-zinc-400 hover:bg-white/[0.03] hover:text-zinc-200'
                }`}
              >
                <Icon
                  className={`h-4 w-4 shrink-0 transition-colors ${
                    active ? 'text-white' : 'text-zinc-500'
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Unified External Links Footer in Sidebar (Consistent ArrowUpRight Iconography) */}
        <div className="space-y-1 border-t border-white/[0.07] px-3 py-4 text-xs">
          <a
            href={`https://wa.me/${BRAND_LINKS.whatsappNumber}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[38px] items-center justify-between rounded-lg px-3 text-zinc-400 transition duration-200 ease-hardware hover:bg-white/[0.03] hover:text-emerald-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>WhatsApp</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-colors duration-200 ease-hardware group-hover:text-emerald-400" />
          </a>
          <a
            href={BRAND_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[38px] items-center justify-between rounded-lg px-3 text-zinc-400 transition duration-200 ease-hardware hover:bg-white/[0.03] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-colors duration-200 ease-hardware group-hover:text-white" />
          </a>
          <a
            href={BRAND_LINKS.credly}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex min-h-[38px] items-center justify-between rounded-lg px-3 text-zinc-400 transition duration-200 ease-hardware hover:bg-white/[0.03] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
          >
            <span>Credly</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-zinc-500 transition-colors duration-200 ease-hardware group-hover:text-white" />
          </a>
        </div>
      </aside>

      {/* Main Column */}
      <div className="relative flex min-h-screen flex-col lg:pl-[256px]">
        {/* Minimal Single-Row Obsidian Top Bar */}
        <header className="sticky top-0 z-20 border-b border-white/[0.07] bg-[#050507]/90 backdrop-blur-md">
          <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-10">
            <div className="flex min-w-0 items-center gap-3">
              <button
                type="button"
                onClick={() => navigateTo('inicio')}
                className="flex items-center gap-2.5 lg:hidden whitespace-nowrap shrink-0"
                aria-label="Ir a Inicio"
              >
                <RtBrandMark className="h-6 w-8" />
                <span className="font-display text-sm font-semibold text-white">Alberto RT</span>
              </button>

              <div className="hidden items-center gap-2 text-xs text-zinc-500 lg:flex">
                <span className="text-zinc-400">Digital Innovation &amp; AI Solutions</span>
                <span aria-hidden="true">/</span>
                <span className="font-medium text-zinc-100">{currentNav.label}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigateTo('conectar')}
              className="btn-obsidian-primary inline-flex min-h-[38px] items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2 focus-visible:ring-offset-[#050507]"
            >
              <QrCode className="h-3.5 w-3.5" />
              <span>Cotizar &amp; ID</span>
            </button>
          </div>
        </header>

        {/* Active View Canvas with Generous Safe Bottom Clearance for Floating Gemini Hydrogen */}
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-36 pt-8 sm:px-6 lg:px-10 lg:pb-28 lg:pt-11">
          <div key={viewKey} className="animate-view-enter">
            {activeView === 'inicio' && (
              <EcosystemView onNavigate={navigateTo} onStartQuote={handleStartQuote} />
            )}

            {activeView === 'proyectos' && (
              <ProjectsView onRequestQuoteForProject={handleRequestQuoteForProject} />
            )}

            {activeView === 'stack' && <CredentialsView />}

            {activeView === 'conectar' && (
              <ConnectView
                quoteStep={quoteStep}
                onStepChange={setQuoteStep}
                selectedService={selectedService}
                onServiceChange={setSelectedService}
                selectedScope={selectedScope}
                onScopeChange={setSelectedScope}
                clientNote={clientNote}
                onClientNoteChange={setClientNote}
                onCopy={handleCopy}
              />
            )}
          </div>
        </main>

        {/* Quiet Minimal Footer with Right Clearance for Floating Gemini Hydrogen Pill */}
        <footer className="hidden border-t border-white/[0.07] py-6 lg:block">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 pl-10 pr-60 text-xs text-zinc-500">
            <span>
              Jose Alberto Rodríguez Téllez (Alberto RT) · Digital Innovation &amp; AI Solutions
            </span>
            <span className="shrink-0">Aura Smart Spaces by. RT</span>
          </div>
        </footer>
      </div>

      {/* Compact Mobile Bottom Navigation */}
      <nav
        aria-label="Navegación móvil"
        className="fixed inset-x-0 bottom-0 z-30 border-t border-white/[0.07] bg-[#050507]/95 px-2 py-1.5 backdrop-blur-md lg:hidden"
      >
        <div className="mx-auto grid max-w-md grid-cols-4 gap-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = activeView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => navigateTo(item.id)}
                aria-current={active ? 'page' : undefined}
                className={`flex min-h-[44px] flex-col items-center justify-center gap-1 rounded-xl px-1 text-[11px] font-medium transition duration-200 ease-hardware ${
                  active ? 'surface-l2 text-white' : 'border border-transparent text-zinc-500'
                }`}
              >
                <Icon className={`h-4 w-4 ${active ? 'text-white' : 'text-zinc-500'}`} />
                <span className="truncate">{item.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Floating Gemini Hydrogen AI Concierge */}
      <HydrogenAssistant
        onNavigate={navigateTo}
        onStartQuote={handleStartQuote}
      />

      {/* Accessible Confirmation Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="surface-l1 fixed bottom-36 right-4 z-50 flex items-center gap-2.5 rounded-xl border-emerald-500/30 px-4 py-3 text-xs font-medium text-white backdrop-blur-md lg:bottom-24 lg:right-6"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
