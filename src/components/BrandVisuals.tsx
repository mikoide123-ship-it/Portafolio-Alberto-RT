import React, { useMemo, useId } from 'react';

export const GoogleSignatureDots: React.FC<{ size?: 'sm' | 'md' }> = ({ size = 'sm' }) => {
  const dotClass = size === 'sm' ? 'h-1.5 w-1.5' : 'h-2 w-2';
  return (
    <span className="inline-flex items-center gap-1.5" aria-hidden="true">
      <span className={`${dotClass} rounded-full bg-[#4285F4]`} />
      <span className={`${dotClass} rounded-full bg-[#EA4335]`} />
      <span className={`${dotClass} rounded-full bg-[#FBBC05]`} />
      <span className={`${dotClass} rounded-full bg-[#34A853]`} />
    </span>
  );
};

export const RtBrandMark: React.FC<{ className?: string }> = ({ className = 'h-8 w-10' }) => {
  const uid = useId().replace(/:/g, '');
  return (
    <svg
      viewBox="0 0 120 88"
      className={className}
      role="img"
      aria-label="Monograma RT Alberto RT"
      fill="none"
    >
      <defs>
        <linearGradient
          id={`${uid}-blue`}
          x1="10"
          y1="12"
          x2="54"
          y2="76"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#60A5FA" />
          <stop offset="55%" stopColor="#4285F4" />
          <stop offset="100%" stopColor="#1D4ED8" />
        </linearGradient>
        <linearGradient
          id={`${uid}-red`}
          x1="22"
          y1="36"
          x2="66"
          y2="20"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#EA4335" />
          <stop offset="100%" stopColor="#FB7185" />
        </linearGradient>
        <linearGradient
          id={`${uid}-amber`}
          x1="34"
          y1="44"
          x2="96"
          y2="14"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="55%" stopColor="#FBBC05" />
          <stop offset="100%" stopColor="#EA4335" />
        </linearGradient>
        <linearGradient
          id={`${uid}-green`}
          x1="72"
          y1="22"
          x2="108"
          y2="76"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0%" stopColor="#34A853" />
          <stop offset="50%" stopColor="#10B981" />
          <stop offset="100%" stopColor="#06B6D4" />
        </linearGradient>
      </defs>

      <path
        d="M12 14 H42 C53 14 59 21 59 31 C59 41 52 47 41 47 H28 L16 62 V74 L26 66 V40 H39 C45 40 48 36 48 31 C48 26 45 23 39 23 H19 L12 14 Z"
        fill={`url(#${uid}-blue)`}
      />
      <path
        d="M14 54 C20 42 32 39 45 42 C53 44 58 39 58 31 C58 25 54 20 48 18 C57 19 63 26 63 35 C63 44 55 50 43 50 C31 50 23 53 16 63 L14 54 Z"
        fill={`url(#${uid}-red)`}
        opacity="0.92"
      />
      <path d="M34 45 L46 43 L67 74 H53 L34 45 Z" fill={`url(#${uid}-amber)`} />
      <path d="M60 14 H108 L99 24 H84 L74 34 L70 24 H60 Z" fill={`url(#${uid}-amber)`} />
      <path d="M73 24 H86 V64 L73 75 V24 Z" fill={`url(#${uid}-blue)`} opacity="0.95" />
      <path
        d="M84 24 H98 L108 14 L92 28 V62 L73 75 L84 62 V24 Z"
        fill={`url(#${uid}-green)`}
      />
    </svg>
  );
};

// ============================================================================
// Pure-TypeScript QR Code Matrix Generator (Version 4-L, 33x33, GF(256) RS)
// ============================================================================

const QR_GF_EXP = new Uint8Array(512);
const QR_GF_LOG = new Uint8Array(256);
(() => {
  let x = 1;
  for (let i = 0; i < 255; i++) {
    QR_GF_EXP[i] = x;
    QR_GF_LOG[x] = i;
    x <<= 1;
    if (x & 0x100) x ^= 0x11d;
  }
  for (let i = 255; i < 512; i++) {
    QR_GF_EXP[i] = QR_GF_EXP[i - 255];
  }
})();

function qrGfMul(a: number, b: number): number {
  if (a === 0 || b === 0) return 0;
  return QR_GF_EXP[QR_GF_LOG[a] + QR_GF_LOG[b]];
}

function qrRsCompute(data: number[], ecCount: number): number[] {
  let gen = [1];
  for (let i = 0; i < ecCount; i++) {
    const next = new Array(gen.length + 1).fill(0);
    const factor = QR_GF_EXP[i];
    for (let j = 0; j < gen.length; j++) {
      next[j] ^= gen[j];
      next[j + 1] ^= qrGfMul(gen[j], factor);
    }
    gen = next;
  }

  const msg = [...data, ...new Array(ecCount).fill(0)];
  for (let i = 0; i < data.length; i++) {
    const coef = msg[i];
    if (coef !== 0) {
      for (let j = 0; j < gen.length; j++) {
        msg[i + j] ^= qrGfMul(gen[j], coef);
      }
    }
  }
  return msg.slice(data.length);
}

function qrFormatBits(mask: number): number {
  const data = (1 << 3) | mask;
  let d = data << 10;
  const g = 0x537;
  for (let bit = 14; bit >= 10; bit--) {
    if ((d >> bit) & 1) {
      d ^= g << (bit - 10);
    }
  }
  return ((data << 10) | d) ^ 0x5412;
}

function generateQrMatrixV4L(text: string): boolean[][] {
  const size = 33;
  const bytes = Array.from(new TextEncoder().encode(text));

  const bits: number[] = [];
  const pushBits = (val: number, len: number) => {
    for (let i = len - 1; i >= 0; i--) {
      bits.push((val >> i) & 1);
    }
  };

  pushBits(0b0100, 4);
  pushBits(bytes.length, 8);
  for (const b of bytes) pushBits(b, 8);

  const maxDataBits = 80 * 8;
  const termLen = Math.min(4, maxDataBits - bits.length);
  for (let i = 0; i < termLen; i++) bits.push(0);
  while (bits.length % 8 !== 0) bits.push(0);

  const dataBytes: number[] = [];
  for (let i = 0; i < bits.length; i += 8) {
    let byte = 0;
    for (let j = 0; j < 8; j++) byte = (byte << 1) | bits[i + j];
    dataBytes.push(byte);
  }
  const padPatterns = [0xec, 0x11];
  let padIdx = 0;
  while (dataBytes.length < 80) {
    dataBytes.push(padPatterns[padIdx % 2]);
    padIdx++;
  }

  const ecBytes = qrRsCompute(dataBytes, 20);
  const fullCodewords = [...dataBytes, ...ecBytes];
  const fullBits: number[] = [];
  for (const cw of fullCodewords) {
    for (let i = 7; i >= 0; i--) fullBits.push((cw >> i) & 1);
  }
  for (let i = 0; i < 7; i++) fullBits.push(0);

  const base: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));
  const reserved: boolean[][] = Array.from({ length: size }, () => Array(size).fill(false));

  const setFinder = (top: number, left: number) => {
    for (let r = -1; r <= 7; r++) {
      for (let c = -1; c <= 7; c++) {
        const rr = top + r;
        const cc = left + c;
        if (rr < 0 || rr >= size || cc < 0 || cc >= size) continue;
        reserved[rr][cc] = true;
        if (r === -1 || r === 7 || c === -1 || c === 7) {
          base[rr][cc] = false;
        } else if (
          r === 0 ||
          r === 6 ||
          c === 0 ||
          c === 6 ||
          (r >= 2 && r <= 4 && c >= 2 && c <= 4)
        ) {
          base[rr][cc] = true;
        } else {
          base[rr][cc] = false;
        }
      }
    }
  };

  setFinder(0, 0);
  setFinder(0, size - 7);
  setFinder(size - 7, 0);

  for (let r = -2; r <= 2; r++) {
    for (let c = -2; c <= 2; c++) {
      const rr = 26 + r;
      const cc = 26 + c;
      reserved[rr][cc] = true;
      base[rr][cc] = Math.abs(r) === 2 || Math.abs(c) === 2 || (r === 0 && c === 0);
    }
  }

  for (let i = 8; i < size - 8; i++) {
    reserved[6][i] = true;
    base[6][i] = i % 2 === 0;
    reserved[i][6] = true;
    base[i][6] = i % 2 === 0;
  }

  reserved[4 * 4 + 9][8] = true;
  base[4 * 4 + 9][8] = true;

  const fmtCoords1: [number, number][] = [
    [8, 0], [8, 1], [8, 2], [8, 3], [8, 4], [8, 5], [8, 7], [8, 8],
    [7, 8], [5, 8], [4, 8], [3, 8], [2, 8], [1, 8], [0, 8],
  ];
  const fmtCoords2: [number, number][] = [
    [32, 8], [31, 8], [30, 8], [29, 8], [28, 8], [27, 8], [26, 8],
    [8, 25], [8, 26], [8, 27], [8, 28], [8, 29], [8, 30], [8, 31], [8, 32],
  ];
  for (const [r, c] of [...fmtCoords1, ...fmtCoords2]) {
    reserved[r][c] = true;
  }

  const dataPos: [number, number][] = [];
  let col = size - 1;
  let dirUp = true;
  while (col > 0) {
    if (col === 6) col--;
    for (let step = 0; step < size; step++) {
      const r = dirUp ? size - 1 - step : step;
      for (const dc of [0, -1]) {
        const c = col + dc;
        if (!reserved[r][c]) {
          dataPos.push([r, c]);
        }
      }
    }
    col -= 2;
    dirUp = !dirUp;
  }

  const maskFn = (m: number, r: number, c: number): boolean => {
    switch (m) {
      case 0: return (r + c) % 2 === 0;
      case 1: return r % 2 === 0;
      case 2: return c % 3 === 0;
      case 3: return (r + c) % 3 === 0;
      case 4: return (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0;
      case 5: return ((r * c) % 2) + ((r * c) % 3) === 0;
      case 6: return (((r * c) % 2) + ((r * c) % 3)) % 2 === 0;
      default: return (((r + c) % 2) + ((r * c) % 3)) % 2 === 0;
    }
  };

  let bestMatrix = base;
  let bestScore = Number.MAX_SAFE_INTEGER;

  for (let m = 0; m < 8; m++) {
    const mat = base.map((row) => [...row]);
    for (let i = 0; i < dataPos.length; i++) {
      const [r, c] = dataPos[i];
      const bit = fullBits[i] === 1;
      mat[r][c] = maskFn(m, r, c) ? !bit : bit;
    }

    const fmt = qrFormatBits(m);
    for (let i = 0; i < 15; i++) {
      const bit = ((fmt >> (14 - i)) & 1) === 1;
      const [r1, c1] = fmtCoords1[i];
      const [r2, c2] = fmtCoords2[i];
      mat[r1][c1] = bit;
      mat[r2][c2] = bit;
    }

    let score = 0;
    for (let r = 0; r < size; r++) {
      let run = 1;
      for (let c = 1; c < size; c++) {
        if (mat[r][c] === mat[r][c - 1]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let c = 0; c < size; c++) {
      let run = 1;
      for (let r = 1; r < size; r++) {
        if (mat[r][c] === mat[r - 1][c]) run++;
        else {
          if (run >= 5) score += 3 + (run - 5);
          run = 1;
        }
      }
      if (run >= 5) score += 3 + (run - 5);
    }
    for (let r = 0; r < size - 1; r++) {
      for (let c = 0; c < size - 1; c++) {
        const v = mat[r][c];
        if (mat[r][c + 1] === v && mat[r + 1][c] === v && mat[r + 1][c + 1] === v) {
          score += 3;
        }
      }
    }

    if (score < bestScore) {
      bestScore = score;
      bestMatrix = mat;
    }
  }

  return bestMatrix;
}

export const DynamicQrSvg: React.FC<{ value: string; className?: string }> = ({
  value,
  className,
}) => {
  const matrix = useMemo(() => generateQrMatrixV4L(value), [value]);
  const size = matrix.length;
  const quiet = 2;
  const total = size + quiet * 2;

  return (
    <svg
      viewBox={`0 0 ${total} ${total}`}
      className={className}
      role="img"
      aria-label={`Código QR para ${value}`}
      shapeRendering="crispEdges"
    >
      <rect width={total} height={total} rx={1.5} fill="#FFFFFF" />
      {matrix.map((row, r) =>
        row.map((dark, c) =>
          dark ? (
            <rect
              key={`${r}-${c}`}
              x={c + quiet}
              y={r + quiet}
              width={1}
              height={1}
              fill="#050507"
            />
          ) : null
        )
      )}
    </svg>
  );
};
