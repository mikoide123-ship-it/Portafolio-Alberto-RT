import React, { useState, useId } from 'react';

export type ProjectPreviewId =
  | 'rt-music'
  | 'rt-ai-flow'
  | 'project-ripple'
  | 'simplepos-ia'
  | 'vertex-rt'
  | 'back-to-the-vortex-kids'
  | 'gcp-station';

interface ProjectPreviewBannerProps {
  previewId: string;
  title: string;
  backdropImage?: string;
  previewImage?: string;
  heightClass?: string;
}

function getPreviewBackdropClass(previewId: string): string {
  switch (previewId) {
    case 'rt-music':
      return 'bg-[radial-gradient(ellipse_70%_70%_at_50%_40%,rgba(6,182,212,0.18),rgba(66,133,244,0.08)_50%,transparent_85%)]';
    case 'rt-ai-flow':
      return 'bg-[radial-gradient(ellipse_70%_70%_at_75%_35%,rgba(139,92,246,0.2),rgba(66,133,244,0.08)_55%,transparent_85%)]';
    case 'project-ripple':
      return 'bg-[radial-gradient(ellipse_65%_75%_at_50%_55%,rgba(66,133,244,0.22),rgba(6,182,212,0.08)_55%,transparent_85%)]';
    case 'simplepos-ia':
      return 'bg-[radial-gradient(ellipse_70%_70%_at_30%_40%,rgba(16,185,129,0.18),rgba(66,133,244,0.08)_55%,transparent_85%)]';
    case 'vertex-rt':
      return 'bg-[radial-gradient(ellipse_70%_70%_at_28%_50%,rgba(6,182,212,0.18),rgba(66,133,244,0.07)_55%,transparent_85%)]';
    case 'back-to-the-vortex-kids':
      return 'bg-[radial-gradient(ellipse_65%_70%_at_50%_50%,rgba(245,158,11,0.16),rgba(139,92,246,0.1)_50%,transparent_85%)]';
    case 'gcp-station':
      return 'bg-[radial-gradient(ellipse_70%_70%_at_35%_45%,rgba(66,133,244,0.2),rgba(6,182,212,0.08)_55%,transparent_85%)]';
    default:
      return 'bg-[radial-gradient(ellipse_70%_70%_at_50%_45%,rgba(66,133,244,0.16),transparent_80%)]';
  }
}

const RtMusicPreview: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  const bars = [
    { x: 64, h: 30, delay: '0s' },
    { x: 78, h: 50, delay: '0.15s' },
    { x: 92, h: 40, delay: '0.32s' },
    { x: 106, h: 64, delay: '0.08s' },
    { x: 120, h: 54, delay: '0.45s' },
    { x: 134, h: 74, delay: '0.22s' },
    { x: 148, h: 58, delay: '0.52s' },
    { x: 162, h: 80, delay: '0.12s' },
    { x: 176, h: 66, delay: '0.36s' },
    { x: 190, h: 86, delay: '0.28s' },
    { x: 204, h: 60, delay: '0.48s' },
    { x: 218, h: 76, delay: '0.18s' },
    { x: 232, h: 52, delay: '0.4s' },
    { x: 246, h: 68, delay: '0.06s' },
    { x: 260, h: 46, delay: '0.34s' },
    { x: 274, h: 56, delay: '0.24s' },
    { x: 288, h: 38, delay: '0.5s' },
    { x: 302, h: 26, delay: '0.14s' },
  ];

  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`${uid}-bar`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="55%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0.45" />
        </linearGradient>
        <linearGradient id={`${uid}-wave`} x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#4285F4" stopOpacity="0" />
          <stop offset="35%" stopColor="#22D3EE" stopOpacity="0.85" />
          <stop offset="68%" stopColor="#8B5CF6" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#06B6D4" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Subtle horizontal acoustic reference lines */}
      <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
        <line x1="24" y1="56" x2="356" y2="56" />
        <line x1="24" y1="94" x2="356" y2="94" />
        <line x1="24" y1="134" x2="356" y2="134" />
      </g>

      {/* Neural audio waveform curves */}
      <path
        d="M20 108 C 72 72, 122 134, 190 90 C 254 48, 304 124, 360 84"
        fill="none"
        stroke={`url(#${uid}-wave)`}
        strokeWidth="1.6"
        strokeDasharray="6 4"
        className="preview-dash-flow"
      />
      <path
        d="M20 120 C 84 96, 142 142, 205 104 C 264 70, 312 128, 360 100"
        fill="none"
        stroke="rgba(139,92,246,0.32)"
        strokeWidth="1.1"
      />

      {/* Animated Equalizer Bars */}
      <g>
        {bars.map((bar) => (
          <rect
            key={bar.x}
            x={bar.x}
            y={136 - bar.h}
            width="6"
            height={bar.h}
            rx="3"
            fill={`url(#${uid}-bar)`}
            className="preview-eq-bar"
            style={{ animationDelay: bar.delay }}
          />
        ))}
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="24" y="28">VIERNES AI · NEURAL AUDIO</text>
        <text x="356" y="28" textAnchor="end" fill="#22D3EE">128 BPM</text>
      </g>
    </svg>
  );
};

const RtAiFlowPreview: React.FC = () => {
  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      {/* Operational pipeline connectors */}
      <g fill="none" strokeWidth="1.5">
        <path d="M 96 92 C 130 92, 130 68, 158 68" stroke="rgba(139,92,246,0.38)" />
        <path
          d="M 96 92 C 130 92, 130 68, 158 68"
          stroke="#A78BFA"
          strokeDasharray="4 6"
          className="preview-dash-flow"
        />
        <path d="M 96 92 C 130 92, 130 120, 158 120" stroke="rgba(66,133,244,0.38)" />
        <path
          d="M 96 92 C 130 92, 130 120, 158 120"
          stroke="#60A5FA"
          strokeDasharray="4 6"
          className="preview-dash-flow"
        />
        <path d="M 234 68 C 258 68, 258 92, 278 92" stroke="rgba(6,182,212,0.42)" />
        <path d="M 234 120 C 258 120, 258 92, 278 92" stroke="rgba(6,182,212,0.42)" />
        <path
          d="M 234 68 C 258 68, 258 92, 278 92"
          stroke="#22D3EE"
          strokeDasharray="4 6"
          className="preview-dash-flow"
        />
      </g>

      {/* Node 1: Sandblasting Prep */}
      <g transform="translate(24, 72)">
        <rect
          width="72"
          height="40"
          rx="8"
          fill="#0E131D"
          stroke="rgba(139,92,246,0.5)"
          strokeWidth="1"
        />
        <text x="10" y="17" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#A78BFA">
          FASE 01
        </text>
        <text x="10" y="30" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F1F5F9">
          Sandblast
        </text>
      </g>

      {/* Node 2A: Coating Thickness */}
      <g transform="translate(158, 48)">
        <rect
          width="76"
          height="40"
          rx="8"
          fill="#0E131D"
          stroke="rgba(66,133,244,0.5)"
          strokeWidth="1"
        />
        <text x="10" y="17" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#60A5FA">
          DFT · µm
        </text>
        <text x="10" y="30" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F1F5F9">
          Recubrim.
        </text>
      </g>

      {/* Node 2B: Environmental Telemetry */}
      <g transform="translate(158, 100)">
        <rect
          width="76"
          height="40"
          rx="8"
          fill="#0E131D"
          stroke="rgba(255,255,255,0.14)"
          strokeWidth="1"
        />
        <text x="10" y="17" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
          RH 44%
        </text>
        <text x="10" y="30" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#E2E8F0">
          Ambiente
        </text>
      </g>

      {/* Node 3: QA Sign-off */}
      <g transform="translate(278, 70)">
        <rect
          width="78"
          height="44"
          rx="8"
          fill="#0E131D"
          stroke="rgba(6,182,212,0.55)"
          strokeWidth="1"
        />
        <text x="10" y="18" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#22D3EE">
          QA · IA
        </text>
        <text x="10" y="32" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#F8FAFC">
          Bitácora
        </text>
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.75)">
        <text x="24" y="28">FLOW ENGINE · INDUSTRIAL QA</text>
        <text x="356" y="28" textAnchor="end" fill="#A78BFA">SA 2.5</text>
      </g>
    </svg>
  );
};

const ProjectRipplePreview: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`${uid}-phone`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1E293B" />
          <stop offset="100%" stopColor="#0B0F17" />
        </linearGradient>
      </defs>

      {/* Concentric fluid ripple rings */}
      <g fill="none" strokeLinecap="round">
        <circle
          cx="190"
          cy="100"
          r="42"
          stroke="rgba(66,133,244,0.42)"
          strokeWidth="1.2"
          className="preview-ripple"
        />
        <circle
          cx="190"
          cy="100"
          r="42"
          stroke="rgba(6,182,212,0.36)"
          strokeWidth="1.1"
          className="preview-ripple"
          style={{ animationDelay: '1.1s' }}
        />
        <circle
          cx="190"
          cy="100"
          r="42"
          stroke="rgba(139,92,246,0.3)"
          strokeWidth="1"
          className="preview-ripple"
          style={{ animationDelay: '2.1s' }}
        />
        <circle cx="190" cy="100" r="68" stroke="rgba(255,255,255,0.06)" strokeWidth="1" />
        <circle cx="190" cy="100" r="96" stroke="rgba(255,255,255,0.04)" strokeWidth="1" />
      </g>

      {/* Minimalist mobile UI silhouette safely inset from top/bottom */}
      <g transform="translate(158, 42)" className="preview-float">
        <rect
          width="64"
          height="112"
          rx="13"
          fill={`url(#${uid}-phone)`}
          stroke="rgba(96,165,250,0.48)"
          strokeWidth="1.2"
        />
        <rect x="23" y="7" width="18" height="3" rx="1.5" fill="rgba(255,255,255,0.22)" />
        <rect
          x="8"
          y="18"
          width="48"
          height="28"
          rx="6"
          fill="rgba(66,133,244,0.18)"
          stroke="rgba(96,165,250,0.35)"
          strokeWidth="0.8"
        />
        <circle cx="20" cy="32" r="5" fill="#60A5FA" opacity="0.85" />
        <rect x="30" y="28" width="19" height="3" rx="1.5" fill="rgba(255,255,255,0.75)" />
        <rect x="30" y="34" width="13" height="2.5" rx="1.2" fill="rgba(148,163,184,0.6)" />

        <rect x="8" y="52" width="22" height="24" rx="5" fill="rgba(255,255,255,0.06)" />
        <rect x="34" y="52" width="22" height="24" rx="5" fill="rgba(6,182,212,0.14)" />
        <rect x="8" y="82" width="48" height="14" rx="5" fill="rgba(255,255,255,0.05)" />
        <rect x="22" y="103" width="20" height="2.5" rx="1.2" fill="rgba(255,255,255,0.28)" />
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="24" y="28">GOOGLE PLAY · ANDROID</text>
        <text x="356" y="28" textAnchor="end" fill="#60A5FA">60 FPS UI</text>
      </g>
    </svg>
  );
};

const SimplePosPreview: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`${uid}-area`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#34D399" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#34D399" stopOpacity="0" />
        </linearGradient>
      </defs>

      {/* Left Mini Panel: Sales Analytics + Inventory (safe padding x=24) */}
      <g transform="translate(24, 44)">
        <rect
          width="202"
          height="108"
          rx="10"
          fill="#0D121B"
          stroke="rgba(255,255,255,0.1)"
          strokeWidth="1"
        />
        <text x="12" y="19" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#94A3B8">
          VENTAS DEL DÍA
        </text>
        <text
          x="190"
          y="19"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          fill="#34D399"
        >
          +18.4%
        </text>

        {/* Area Sparkline */}
        <path
          d="M12 72 L38 64 L62 68 L88 50 L114 54 L140 40 L166 44 L190 30 L190 78 L12 78 Z"
          fill={`url(#${uid}-area)`}
        />
        <path
          d="M12 72 L38 64 L62 68 L88 50 L114 54 L140 40 L166 44 L190 30"
          fill="none"
          stroke="#34D399"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="190" cy="30" r="2.8" fill="#34D399" />

        {/* Stock control meter */}
        <text x="12" y="93" fontFamily="JetBrains Mono, monospace" fontSize="7.5" fill="#94A3B8">
          STOCK ÓPTIMO
        </text>
        <rect x="88" y="87" width="102" height="5" rx="2.5" fill="rgba(255,255,255,0.08)" />
        <rect x="88" y="87" width="78" height="5" rx="2.5" fill="#4285F4" />
      </g>

      {/* Right Mini Panel: POS Ticket Preview (safe right margin x=356) */}
      <g transform="translate(238, 44)">
        <rect
          width="118"
          height="108"
          rx="10"
          fill="#0D121B"
          stroke="rgba(16,185,129,0.35)"
          strokeWidth="1"
        />
        <text x="12" y="19" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#34D399">
          TICKET #0418
        </text>
        <line x1="12" y1="27" x2="106" y2="27" stroke="rgba(255,255,255,0.08)" />
        <rect x="12" y="36" width="54" height="3.5" rx="1.5" fill="rgba(226,232,240,0.65)" />
        <rect x="82" y="36" width="24" height="3.5" rx="1.5" fill="rgba(148,163,184,0.6)" />
        <rect x="12" y="48" width="46" height="3.5" rx="1.5" fill="rgba(226,232,240,0.55)" />
        <rect x="82" y="48" width="24" height="3.5" rx="1.5" fill="rgba(148,163,184,0.6)" />
        <rect x="12" y="60" width="58" height="3.5" rx="1.5" fill="rgba(226,232,240,0.55)" />
        <rect x="82" y="60" width="24" height="3.5" rx="1.5" fill="rgba(148,163,184,0.6)" />
        <line
          x1="12"
          y1="74"
          x2="106"
          y2="74"
          stroke="rgba(255,255,255,0.12)"
          strokeDasharray="3 3"
        />
        <text x="12" y="92" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#94A3B8">
          TOTAL
        </text>
        <text
          x="106"
          y="92"
          textAnchor="end"
          fontFamily="JetBrains Mono, monospace"
          fontSize="9.5"
          fill="#F8FAFC"
        >
          $1,240
        </text>
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="24" y="28">SIMPLEPOS + IA · PRODUCCIÓN</text>
        <text x="356" y="28" textAnchor="end" fill="#34D399">SYNC OK</text>
      </g>
    </svg>
  );
};

const VertexRtPreview: React.FC = () => {
  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      {/* Left: CPU & RAM Ring Gauges (safely inset from edges) */}
      <g transform="translate(62, 98)">
        <circle r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4.5" />
        <circle
          r="28"
          fill="none"
          stroke="#22D3EE"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="132 176"
          transform="rotate(-90)"
        />
        <text
          y="-2"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fontWeight="500"
          fill="#F8FAFC"
        >
          24%
        </text>
        <text
          y="11"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          fill="#94A3B8"
        >
          CPU
        </text>
      </g>

      <g transform="translate(132, 98)">
        <circle r="28" fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="4.5" />
        <circle
          r="28"
          fill="none"
          stroke="#60A5FA"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="104 176"
          transform="rotate(-90)"
        />
        <text
          y="-2"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
          fontWeight="500"
          fill="#F8FAFC"
        >
          38%
        </text>
        <text
          y="11"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="7.5"
          fill="#94A3B8"
        >
          RAM
        </text>
      </g>

      {/* Right: Clean Terminal Diagnostic Window (ends at x=356) */}
      <g transform="translate(178, 46)">
        <rect
          width="178"
          height="102"
          rx="10"
          fill="#0B0F17"
          stroke="rgba(34,211,238,0.3)"
          strokeWidth="1"
        />
        <circle cx="13" cy="12" r="2.2" fill="rgba(255,255,255,0.22)" />
        <circle cx="22" cy="12" r="2.2" fill="rgba(255,255,255,0.16)" />
        <circle cx="31" cy="12" r="2.2" fill="rgba(255,255,255,0.12)" />
        <line x1="0" y1="23" x2="178" y2="23" stroke="rgba(255,255,255,0.08)" />

        <g fontFamily="JetBrains Mono, monospace" fontSize="8">
          <text x="12" y="40" fill="#22D3EE">
            &gt; vertex.tune --dev
          </text>
          <text x="12" y="56" fill="#94A3B8">
            services trimmed .. 14
          </text>
          <text x="12" y="72" fill="#94A3B8">
            dpc latency ...... 0.4ms
          </text>
          <text x="12" y="88" fill="#34D399">
            engine ready
          </text>
          <rect x="78" y="80" width="5" height="9" fill="#22D3EE" className="preview-cursor" />
        </g>
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="24" y="28">VERTEX.RT · PERFORMANCE ENGINE</text>
        <text x="356" y="28" textAnchor="end" fill="#22D3EE">WIN64</text>
      </g>
    </svg>
  );
};

const VortexKidsPreview: React.FC = () => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg viewBox="0 0 380 180" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      <defs>
        <linearGradient id={`${uid}-tri`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FBBC05" />
          <stop offset="100%" stopColor="#EA4335" />
        </linearGradient>
        <linearGradient id={`${uid}-orb`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#22D3EE" />
          <stop offset="100%" stopColor="#4285F4" />
        </linearGradient>
      </defs>

      {/* Subtle orbital rings */}
      <ellipse
        cx="190"
        cy="100"
        rx="116"
        ry="36"
        fill="none"
        stroke="rgba(255,255,255,0.08)"
        strokeWidth="1"
        transform="rotate(-10 190 100)"
      />
      <ellipse
        cx="190"
        cy="100"
        rx="74"
        ry="25"
        fill="none"
        stroke="rgba(251,188,5,0.24)"
        strokeWidth="1"
        strokeDasharray="4 6"
        transform="rotate(14 190 100)"
        className="preview-dash-flow"
      />

      {/* Interactive Geometric Shapes */}
      <g className="preview-float">
        <polygon points="190,60 222,116 158,116" fill={`url(#${uid}-tri)`} opacity="0.92" />
        <polygon points="190,72 209,108 171,108" fill="#07090F" opacity="0.55" />
      </g>

      <g className="preview-float" style={{ animationDelay: '0.8s' }}>
        <circle cx="102" cy="92" r="18" fill={`url(#${uid}-orb)`} opacity="0.88" />
        <circle cx="102" cy="92" r="24" fill="none" stroke="rgba(34,211,238,0.35)" strokeWidth="1" />
      </g>

      <g className="preview-float" style={{ animationDelay: '1.5s' }}>
        <rect
          x="258"
          y="72"
          width="32"
          height="32"
          rx="8"
          fill="#8B5CF6"
          opacity="0.88"
          transform="rotate(16 274 88)"
        />
        <circle cx="304" cy="122" r="7" fill="#34A853" opacity="0.9" />
      </g>

      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="24" y="28">VORTEX.KIDS · PLAY &amp; LEARN AI</text>
        <text x="356" y="28" textAnchor="end" fill="#FCD34D">SAFE AI</text>
      </g>
    </svg>
  );
};

const GcpStationPreview: React.FC = () => {
  return (
    <svg viewBox="0 0 540 190" className="h-full w-full" preserveAspectRatio="xMidYMid meet">
      {/* Safe-padded top HUD label */}
      <g fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="rgba(226,232,240,0.78)">
        <text x="28" y="26">GOOGLE CLOUD PLATFORM · COMPUTE ENGINE</text>
        <text x="512" y="26" textAnchor="end" fill="#34D399">VM ACTIVE</text>
      </g>

      {/* Cloud Server Nodes + Data Flow */}
      <g fill="none" strokeWidth="1.5">
        <path d="M 140 104 H 188" stroke="rgba(66,133,244,0.38)" />
        <path
          d="M 140 104 H 188"
          stroke="#60A5FA"
          strokeDasharray="5 6"
          className="preview-dash-flow"
        />
        <path d="M 278 104 H 316" stroke="rgba(6,182,212,0.38)" />
        <path
          d="M 278 104 H 316"
          stroke="#22D3EE"
          strokeDasharray="5 6"
          className="preview-dash-flow"
        />
      </g>

      {/* Cloud Compute Node 1 (starts at x=28) */}
      <g transform="translate(28, 66)">
        <rect
          width="112"
          height="76"
          rx="10"
          fill="#0D121C"
          stroke="rgba(66,133,244,0.45)"
          strokeWidth="1"
        />
        <text x="14" y="24" fontFamily="JetBrains Mono, monospace" fontSize="8.5" fill="#60A5FA">
          GCP VM NODE
        </text>
        <rect x="14" y="38" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
        <rect x="14" y="38" width="60" height="7" rx="3.5" fill="#4285F4" opacity="0.88" />
        <rect x="14" y="52" width="84" height="7" rx="3.5" fill="rgba(255,255,255,0.08)" />
        <rect x="14" y="52" width="48" height="7" rx="3.5" fill="#22D3EE" opacity="0.82" />
      </g>

      {/* Center Build Engine Node */}
      <g transform="translate(188, 72)">
        <rect
          width="90"
          height="64"
          rx="10"
          fill="#0D121C"
          stroke="rgba(139,92,246,0.45)"
          strokeWidth="1"
        />
        <text
          x="45"
          y="29"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          fill="#A78BFA"
        >
          GRADLE
        </text>
        <text
          x="45"
          y="46"
          textAnchor="middle"
          fontFamily="JetBrains Mono, monospace"
          fontSize="8.5"
          fill="#F8FAFC"
        >
          APK BUILD
        </text>
      </g>

      {/* Right Live Cloud Console (ends at x=512, safe 28px right margin) */}
      <g transform="translate(316, 46)">
        <rect
          width="196"
          height="116"
          rx="10"
          fill="#0B0F17"
          stroke="rgba(52,211,153,0.4)"
          strokeWidth="1"
        />
        <rect x="0" y="0" width="196" height="25" rx="10" fill="rgba(255,255,255,0.03)" />
        <line x1="0" y1="25" x2="196" y2="25" stroke="rgba(255,255,255,0.08)" />

        <text x="12" y="16" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#CBD5E1">
          compute-engine-vm
        </text>
        <circle cx="148" cy="13" r="3" fill="#34D399" />
        <text x="156" y="16" fontFamily="JetBrains Mono, monospace" fontSize="8" fill="#34D399">
          Online
        </text>

        <g fontFamily="JetBrains Mono, monospace" fontSize="8">
          <text x="12" y="45" fill="#60A5FA">
            $ gcloud compute ssh vm
          </text>
          <text x="12" y="63" fill="#94A3B8">
            IDE: Android Studio OK
          </text>
          <text x="12" y="81" fill="#94A3B8">
            Out: RT-Music-Beta.apk
          </text>
          <text x="12" y="99" fill="#34D399">
            BUILD SUCCESSFUL
          </text>
          <rect x="102" y="91" width="5" height="9" fill="#34D399" className="preview-cursor" />
        </g>
      </g>
    </svg>
  );
};

function renderCustomSvg(previewId: string): React.ReactNode {
  switch (previewId) {
    case 'rt-music':
      return <RtMusicPreview />;
    case 'rt-ai-flow':
      return <RtAiFlowPreview />;
    case 'project-ripple':
      return <ProjectRipplePreview />;
    case 'simplepos-ia':
      return <SimplePosPreview />;
    case 'vertex-rt':
      return <VertexRtPreview />;
    case 'back-to-the-vortex-kids':
      return <VortexKidsPreview />;
    case 'gcp-station':
      return <GcpStationPreview />;
    default:
      return <RtMusicPreview />;
  }
}

export const ProjectPreviewBanner: React.FC<ProjectPreviewBannerProps> = ({
  previewId,
  title,
  backdropImage,
  previewImage,
  heightClass = 'h-40',
}) => {
  const [previewImgFailed, setPreviewImgFailed] = useState(false);
  const [backdropFailed, setBackdropFailed] = useState(false);
  const showDirectScreenshot = Boolean(previewImage?.trim()) && !previewImgFailed;
  const showBespokeBackdrop = Boolean(backdropImage?.trim()) && !backdropFailed;

  return (
    <div
      className={`relative w-full ${heightClass} overflow-hidden rounded-t-2xl border-b border-white/[0.06] bg-[#050507]`}
    >
      {/* Full-bleed bespoke studio photography + architectural ambient backdrop */}
      {!showDirectScreenshot && (
        <>
          {showBespokeBackdrop && (
            <img
              src={backdropImage}
              alt=""
              aria-hidden="true"
              referrerPolicy="no-referrer"
              onError={() => setBackdropFailed(true)}
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-38 transition duration-300 ease-hardware group-hover:scale-[1.03] group-hover:opacity-48"
            />
          )}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-br from-[#050507]/85 via-[#07080B]/70 to-[#050507]/85"
          />
          <div
            aria-hidden="true"
            className="hero-faded-grid pointer-events-none absolute inset-0 opacity-45"
          />
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 ${getPreviewBackdropClass(previewId)}`}
          />
        </>
      )}

      {showDirectScreenshot ? (
        <img
          src={previewImage}
          alt={`Vista previa de ${title}`}
          referrerPolicy="no-referrer"
          onError={() => setPreviewImgFailed(true)}
          className="h-full w-full object-cover transition duration-200 ease-hardware group-hover:scale-[1.02]"
        />
      ) : (
        <div className="relative z-10 flex h-full w-full items-center justify-center px-1.5 py-1 transition-transform duration-200 ease-hardware group-hover:scale-[1.01]">
          {renderCustomSvg(previewId)}
        </div>
      )}

      {/* Smooth obsidian merge into Level-1 card body (#0A0B0E) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0A0B0E] via-[#0A0B0E]/20 to-transparent"
      />
    </div>
  );
};
