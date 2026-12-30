import type { SoilInputs } from '../types';

/** Interactive crop growth illustration reacting directly to Farm Plan completion % */
export function CropGrowthGraphic({ progressPct }: { progressPct: number }) {
  const stage =
    progressPct >= 85 ? 4 : progressPct >= 55 ? 3 : progressPct >= 25 ? 2 : 1;

  return (
    <svg viewBox="0 0 110 86" className="w-24 h-20 shrink-0" aria-hidden="true">
      {/* Warm sun peeking */}
      <circle cx="88" cy="20" r="10" fill="#FDE08D" opacity="0.9" className="km-float" />
      <circle cx="88" cy="20" r="15" fill="#FDE08D" opacity="0.2" className="km-ripple" />

      {/* Soil mound */}
      <path d="M8 78 Q55 60 102 78 Z" fill="#5D3A24" />
      <path d="M18 78 Q55 65 92 78 Z" fill="#7A4C2E" opacity="0.7" />

      {/* Stem & leaves growing with progress */}
      <g className="km-sway">
        <path
          d={
            stage === 1
              ? 'M55 70 Q55 58 55 52'
              : stage === 2
                ? 'M55 70 Q54 50 55 38'
                : stage === 3
                  ? 'M55 70 Q52 44 56 26'
                  : 'M55 70 Q50 40 58 18'
          }
          stroke="#7FE0A1"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
        />

        {/* Base sprout leaves (always visible) */}
        <path d="M55 58 Q38 54 34 42 Q47 44 55 56 Z" fill="#63D18E" />
        <path d="M55 58 Q72 54 76 42 Q63 44 55 56 Z" fill="#49B178" />

        {stage >= 2 && (
          <>
            <path d="M54 45 Q32 39 28 24 Q45 30 54 43 Z" fill="#88E5AC" />
            <path d="M55 45 Q77 39 81 24 Q64 30 55 43 Z" fill="#5BC487" />
          </>
        )}

        {stage >= 3 && (
          <>
            <path d="M55 32 Q39 24 38 14 Q49 20 55 30 Z" fill="#B5F2CB" />
            <ellipse cx="56" cy="22" rx="4.5" ry="7" fill="#FDE08D" opacity="0.85" />
          </>
        )}

        {stage >= 4 && (
          <g fill="#FFD24C">
            <ellipse cx="63" cy="18" rx="4" ry="7" transform="rotate(28 63 18)" />
            <ellipse cx="54" cy="16" rx="4" ry="7" transform="rotate(-18 54 16)" />
            <ellipse cx="68" cy="25" rx="3.8" ry="6.5" transform="rotate(42 68 25)" />
          </g>
        )}
      </g>
    </svg>
  );
}

/** Animated soil horizon reacting to user NPK / pH / OC sliders */
export function SoilProfileGraphic({ soil }: { soil: SoilInputs }) {
  const healthRatio = Math.min(
    1,
    Math.max(
      0.15,
      ((soil.ph >= 6 && soil.ph <= 7.5 ? 1 : 0.4) +
        Math.min(1, soil.nitrogen / 320) +
        Math.min(1, soil.phosphorus / 20) +
        Math.min(1, soil.potassium / 220) +
        Math.min(1, soil.organicCarbon / 0.7)) /
        5
    )
  );
  const hue = healthRatio >= 0.75 ? '#5CE092' : healthRatio >= 0.5 ? '#F5C451' : '#F28B82';

  return (
    <svg viewBox="0 0 112 86" className="w-24 h-20 shrink-0" aria-hidden="true">
      {/* Topsoil */}
      <rect x="10" y="28" width="92" height="18" rx="4" fill="#3B2416" />
      {/* Subsoil */}
      <rect x="10" y="47" width="92" height="17" rx="4" fill="#633D24" />
      {/* Mineral base */}
      <rect x="10" y="65" width="92" height="14" rx="4" fill="#8C5F3B" />

      {/* Healthy shoot on top */}
      <g className="km-sway">
        <line x1="56" y1="28" x2="56" y2="12" stroke={hue} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M56 20 Q42 15 40 6 Q51 10 56 19 Z" fill={hue} />
        <path d="M56 20 Q70 15 72 6 Q61 10 56 19 Z" fill={hue} opacity="0.82" />
      </g>

      {/* Nutrient particles rising subtly */}
      <circle cx="28" cy="40" r="3" fill="#7CD6F7" className="km-float" />
      <circle cx="52" cy="54" r="3" fill="#FDE08D" className="km-float" style={{ animationDelay: '0.6s' }} />
      <circle cx="78" cy="39" r="3" fill="#8BE0AE" className="km-float" style={{ animationDelay: '1.1s' }} />
      <circle cx="88" cy="60" r="2.5" fill="#F5A664" className="km-float" style={{ animationDelay: '0.3s' }} />
      <circle cx="34" cy="66" r="2.5" fill="#D5B8F5" className="km-float" style={{ animationDelay: '1.4s' }} />
    </svg>
  );
}

/** Botanical leaf scan graphic for Disease Lab header */
export function LeafScanGraphic() {
  return (
    <svg viewBox="0 0 96 86" className="w-24 h-20 shrink-0" aria-hidden="true">
      <rect x="10" y="8" width="76" height="70" rx="14" fill="rgba(255,255,255,0.08)" stroke="rgba(189,242,216,0.35)" strokeWidth="1.5" />
      <g className="km-sway">
        <path
          d="M48 66 C26 60 22 34 48 16 C74 34 70 60 48 66 Z"
          fill="#63D18E"
          opacity="0.92"
        />
        <line x1="48" y1="22" x2="48" y2="66" stroke="#143D30" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M48 34 L38 28 M48 44 L59 38 M48 52 L37 46" stroke="#143D30" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      <line x1="18" y1="14" x2="78" y2="14" stroke="#FDE08D" strokeWidth="2.5" strokeLinecap="round" className="km-scan" />
    </svg>
  );
}

/** Animated mandi market trend graphic */
export function MandiPulseGraphic() {
  return (
    <svg viewBox="0 0 112 72" className="w-24 h-16 shrink-0" aria-hidden="true">
      <defs>
        <linearGradient id="kmMandiFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FDE08D" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#FDE08D" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M8 54 L26 42 L44 48 L64 28 L82 32 L102 14 L102 64 L8 64 Z"
        fill="url(#kmMandiFill)"
      />
      <path
        d="M8 54 L26 42 L44 48 L64 28 L82 32 L102 14"
        fill="none"
        stroke="#FDE08D"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="km-dash-flow"
      />
      <circle cx="102" cy="14" r="5" fill="#FDE08D" className="km-float" />
      <circle cx="102" cy="14" r="9" fill="#FDE08D" opacity="0.28" className="km-ripple" />
    </svg>
  );
}

/** Playful rolling tractor with bouncing cab & gentle exhaust puff */
export function TractorSceneGraphic() {
  return (
    <svg viewBox="0 0 132 80" className="w-28 h-18 shrink-0" aria-hidden="true">
      {/* Ground line */}
      <line x1="8" y1="68" x2="124" y2="68" stroke="rgba(255,255,255,0.3)" strokeWidth="2.5" strokeLinecap="round" />

      {/* Exhaust puffs */}
      <circle cx="76" cy="18" r="4" fill="#FFF3D4" className="km-puff" />
      <circle cx="76" cy="18" r="3.2" fill="#FFF3D4" className="km-puff" style={{ animationDelay: '0.9s' }} />

      <g className="km-bounce-soft">
        {/* Exhaust pipe */}
        <rect x="75" y="21" width="5" height="16" rx="2" fill="#3D2618" />
        {/* Hood */}
        <rect x="64" y="34" width="38" height="18" rx="5" fill="#FDE08D" />
        {/* Cab */}
        <path d="M32 24 H62 V52 H32 Z" rx="4" fill="#FFE8A3" />
        <rect x="38" y="28" width="18" height="13" rx="2" fill="#3D6B82" />
        {/* Roof */}
        <rect x="28" y="20" width="38" height="5" rx="2.5" fill="#FFF8E2" />
      </g>

      {/* Big rear wheel */}
      <g className="km-spin-slow" style={{ transformOrigin: '44px 56px' }}>
        <circle cx="44" cy="56" r="14" fill="#2A180D" />
        <circle cx="44" cy="56" r="6" fill="#FDE08D" />
        <line x1="44" y1="42" x2="44" y2="70" stroke="#5A3720" strokeWidth="2" />
        <line x1="30" y1="56" x2="58" y2="56" stroke="#5A3720" strokeWidth="2" />
      </g>

      {/* Front wheel */}
      <g className="km-spin-slow" style={{ transformOrigin: '94px 60px' }}>
        <circle cx="94" cy="60" r="10" fill="#2A180D" />
        <circle cx="94" cy="60" r="4.2" fill="#FDE08D" />
        <line x1="94" y1="50" x2="94" y2="70" stroke="#5A3720" strokeWidth="1.6" />
        <line x1="84" y1="60" x2="104" y2="60" stroke="#5A3720" strokeWidth="1.6" />
      </g>
    </svg>
  );
}

/** RSK location beacon with animated ripple rings */
export function SupportPinGraphic() {
  return (
    <svg viewBox="0 0 88 80" className="w-20 h-18 shrink-0" aria-hidden="true">
      <circle cx="44" cy="40" r="22" fill="#93C5F5" opacity="0.25" className="km-ripple" />
      <circle cx="44" cy="40" r="15" fill="#93C5F5" opacity="0.25" className="km-ripple" style={{ animationDelay: '0.8s' }} />
      <g className="km-float">
        <path
          d="M44 16 C33 16 25 24 25 34 C25 48 44 65 44 65 C44 65 63 48 63 34 C63 24 55 16 44 16 Z"
          fill="#FDE08D"
        />
        <circle cx="44" cy="34" r="7" fill="#1E3A5F" />
      </g>
    </svg>
  );
}

/** Live breathing voice wave bars for Mithra Assistant */
export function MithraWaveGraphic({ active = false }: { active?: boolean }) {
  const heights = [18, 30, 44, 34, 24, 38, 22];
  return (
    <div className="flex items-center gap-1 h-12 shrink-0" aria-hidden="true">
      {heights.map((h, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-full transition-colors ${
            active ? 'bg-[#FDE08D]' : 'bg-[#9BE4BC]'
          } km-wave`}
          style={{
            height: `${h}px`,
            animationDelay: `${i * 0.14}s`,
            animationDuration: active ? '0.65s' : '1.4s',
          }}
        />
      ))}
    </div>
  );
}

/** Warm wheat sheaf graphic for Journal & Schemes */
export function WheatSheafGraphic() {
  return (
    <svg viewBox="0 0 88 80" className="w-20 h-18 shrink-0" aria-hidden="true">
      <g className="km-sway" fill="#FDE08D">
        <path d="M44 72 Q42 42 44 14" stroke="#FDE08D" strokeWidth="3" fill="none" strokeLinecap="round" />
        {[20, 32, 44, 56].map((y, idx) => (
          <g key={y}>
            <ellipse cx={36} cy={y} rx="5" ry="9" transform={`rotate(-36 36 ${y})`} opacity={0.92 - idx * 0.08} />
            <ellipse cx={52} cy={y} rx="5" ry="9" transform={`rotate(36 52 ${y})`} opacity={0.92 - idx * 0.08} />
          </g>
        ))}
        <ellipse cx="44" cy="12" rx="4.2" ry="7.5" />
      </g>
    </svg>
  );
}
