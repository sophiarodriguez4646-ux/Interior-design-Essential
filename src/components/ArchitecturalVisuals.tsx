import React, {useState} from 'react';
import {Building2} from 'lucide-react';

interface ArchitecturalImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
  label?: string;
}

export const ArchitecturalImage: React.FC<ArchitecturalImageProps> = ({
  src,
  alt,
  className = '',
  priority = false,
  label,
}) => {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative flex flex-col items-center justify-center bg-gradient-to-br from-[#2a2b2e] via-[#1f2022] to-[#151618] border border-white/10 text-[#b4b6ba] p-6 text-center ${className}`}
      >
        <Building2 className="w-7 h-7 mb-2 opacity-60" strokeWidth={1.25} />
        <span className="font-serif text-base tracking-wide text-white/90">{label || alt}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      onError={() => setFailed(true)}
      className={className}
    />
  );
};

/* Delicate CAD chandelier architectural line-art motif matching the reference About Us top-right backdrop */
export const ChandelierLineArt: React.FC<{className?: string}> = ({className = ''}) => (
  <svg
    viewBox="0 0 220 220"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    {/* Vertical chain / rod */}
    <line x1="110" y1="0" x2="110" y2="96" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" />
    <circle cx="110" cy="48" r="4" stroke="currentColor" strokeWidth="1" />
    <path d="M98 96 C98 86 122 86 122 96 L118 112 L102 112 Z" stroke="currentColor" strokeWidth="1" />
    {/* Arms */}
    <path d="M104 112 C82 112 60 128 54 148" stroke="currentColor" strokeWidth="1" />
    <path d="M116 112 C138 112 160 128 166 148" stroke="currentColor" strokeWidth="1" />
    <line x1="110" y1="112" x2="110" y2="146" stroke="currentColor" strokeWidth="1" />
    {/* Left tulip shade */}
    <path
      d="M40 148 C34 168 38 186 54 188 C70 186 74 168 68 148 C62 152 46 152 40 148 Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path d="M46 140 L62 140 L59 148 L49 148 Z" stroke="currentColor" strokeWidth="1" />
    {/* Center tulip shade */}
    <path
      d="M96 146 C90 166 94 184 110 186 C126 184 130 166 124 146 C118 150 102 150 96 146 Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path d="M102 138 L118 138 L115 146 L105 146 Z" stroke="currentColor" strokeWidth="1" />
    {/* Right tulip shade */}
    <path
      d="M152 148 C146 168 150 186 166 188 C182 186 186 168 180 148 C174 152 158 152 152 148 Z"
      stroke="currentColor"
      strokeWidth="1"
    />
    <path d="M158 140 L174 140 L171 148 L161 148 Z" stroke="currentColor" strokeWidth="1" />
    {/* Bottom finial */}
    <path d="M104 186 L116 186 L110 202 Z" stroke="currentColor" strokeWidth="1" />
  </svg>
);

/* Architectural material & drapery elevation inset matching the lower-right crop in About Us without duplicating any photo */
export const MaterialElevationPlate: React.FC<{onClick?: () => void}> = ({onClick}) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Inspect studio material library"
    className="group relative w-full h-36 sm:h-40 overflow-hidden border border-white/15 bg-[#1b1c1e] text-left transition-transform duration-200 hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/80"
  >
    <div className="grid grid-cols-12 h-full w-full">
      {/* Left sunlit linen stone block */}
      <div className="col-span-5 h-full bg-gradient-to-br from-[#dad7d0] via-[#b8b4ab] to-[#87847d] relative p-3 flex flex-col justify-between">
        <div className="w-6 h-px bg-[#1f2022]/50" />
        <div className="text-[10px] tracking-[0.16em] uppercase text-[#1c1d1f]/80 font-medium">
          Jura Limestone
        </div>
      </div>
      {/* Middle warm travertine edge */}
      <div className="col-span-2 h-full bg-gradient-to-b from-[#665f56] via-[#4a443d] to-[#2e2a26]" />
      {/* Right pleated dark charcoal drapery study */}
      <div
        className="col-span-5 h-full relative flex flex-col justify-between p-3"
        style={{
          backgroundImage:
            'repeating-linear-gradient(90deg, #17181a 0px, #2b2d30 8px, #141517 16px)',
        }}
      >
        <div className="self-end text-[10px] tracking-widest uppercase text-white/60 tabular-nums">
          02 / Study
        </div>
        <div className="text-[10px] tracking-[0.14em] uppercase text-white/85 font-medium">
          Belgian Wool Sheer
        </div>
      </div>
    </div>
    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/15 transition-colors duration-200" />
  </button>
);

export const BrandLogoMark: React.FC<{className?: string}> = ({className = ''}) => (
  <svg
    viewBox="0 0 28 14"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
    className={className}
  >
    <rect x="0" y="1" width="7" height="12" fill="currentColor" />
    <rect x="10" y="1" width="7" height="12" stroke="currentColor" strokeWidth="1.2" />
    <line x1="12" y1="3" x2="12" y2="11" stroke="currentColor" strokeWidth="1" />
    <line x1="15" y1="3" x2="15" y2="11" stroke="currentColor" strokeWidth="1" />
    <rect x="20" y="1" width="7" height="12" fill="currentColor" opacity="0.85" />
  </svg>
);

/* Architectural site coordination & elevation plate for Service 07 */
export const SiteCoordinationVisual: React.FC<{className?: string}> = ({className = ''}) => (
  <div
    role="img"
    aria-label="Chelsea townhouse architectural elevation and site coordination study"
    className={`relative w-full h-full overflow-hidden bg-gradient-to-br from-[#232528] via-[#191a1d] to-[#111214] ${className}`}
  >
    <svg
      viewBox="0 0 400 300"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="w-full h-full"
      preserveAspectRatio="xMidYMid slice"
    >
      {/* Subtle architectural drafting grid */}
      <g stroke="rgba(255,255,255,0.06)" strokeWidth="0.75">
        <line x1="40" y1="0" x2="40" y2="300" />
        <line x1="120" y1="0" x2="120" y2="300" />
        <line x1="200" y1="0" x2="200" y2="300" />
        <line x1="280" y1="0" x2="280" y2="300" />
        <line x1="360" y1="0" x2="360" y2="300" />
        <line x1="0" y1="60" x2="400" y2="60" />
        <line x1="0" y1="150" x2="400" y2="150" />
        <line x1="0" y1="240" x2="400" y2="240" />
      </g>

      {/* Architectural Elevation: Twin Tall Chelsea Casements + Arched Threshold */}
      <g stroke="rgba(255,255,255,0.34)" strokeWidth="1">
        <rect x="48" y="42" width="124" height="184" fill="rgba(255,255,255,0.02)" />
        <line x1="89" y1="42" x2="89" y2="226" />
        <line x1="130" y1="42" x2="130" y2="226" />
        <line x1="48" y1="104" x2="172" y2="104" />
        <line x1="48" y1="165" x2="172" y2="165" />

        {/* Curved plaster archway */}
        <path
          d="M214 226 L214 114 C214 70 250 42 284 42 C318 42 354 70 354 114 L354 226"
          fill="rgba(255,255,255,0.03)"
        />
        <path
          d="M226 226 L226 118 C226 82 254 56 284 56 C314 56 342 82 342 118 L342 226"
          strokeOpacity="0.45"
        />

        {/* Floor Datum & Dimension Line */}
        <line x1="26" y1="226" x2="374" y2="226" strokeOpacity="0.6" />
        <line x1="48" y1="250" x2="354" y2="250" strokeDasharray="3 3" strokeOpacity="0.45" />
        <line x1="48" y1="244" x2="48" y2="256" strokeOpacity="0.55" />
        <line x1="172" y1="244" x2="172" y2="256" strokeOpacity="0.55" />
        <line x1="214" y1="244" x2="214" y2="256" strokeOpacity="0.55" />
        <line x1="354" y1="244" x2="354" y2="256" strokeOpacity="0.55" />
      </g>

      {/* Warm brass datum focal point */}
      <circle cx="284" cy="134" r="18" stroke="#b49662" strokeWidth="1" strokeOpacity="0.7" />
      <line x1="284" y1="56" x2="284" y2="116" stroke="#b49662" strokeWidth="0.9" strokeOpacity="0.65" />
    </svg>

    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
    <div className="absolute left-4 bottom-3 text-[10px] tracking-[0.16em] uppercase text-white/65 tabular-nums">
      Chelsea Site Elevation · Section A-A
    </div>
  </div>
);
