import type { WeatherMood } from '../types';

interface WeatherHeroSceneProps {
  mood: WeatherMood;
  compact?: boolean;
}

export function WeatherBackdropEffects({ mood }: { mood: WeatherMood }) {
  if (mood === 'rain' || mood === 'storm') {
    const drops = Array.from({ length: mood === 'storm' ? 22 : 16 }, (_, idx) => idx);
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {mood === 'storm' && (
          <div className="km-lightning absolute inset-0 bg-gradient-to-br from-[#FDEFA6]/45 via-white/25 to-transparent" />
        )}
        {drops.map((i) => (
          <span
            key={i}
            className="km-rain-drop absolute top-0 w-[2px] h-7 rounded-full bg-gradient-to-b from-transparent via-white/60 to-sky-100/80"
            style={{
              left: `${(i * 6.4 + 4) % 98}%`,
              animationDelay: `${(i * 0.19) % 1.4}s`,
              animationDuration: `${0.95 + (i % 4) * 0.16}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === 'night') {
    const stars = [
      [12, 18], [26, 12], [44, 24], [62, 15], [76, 22], [89, 14], [18, 42], [70, 38], [84, 48], [35, 34],
    ];
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {stars.map(([left, top], idx) => (
          <span
            key={idx}
            className="km-twinkle absolute w-1.5 h-1.5 rounded-full bg-[#FFF7C2]"
            style={{
              left: `${left}%`,
              top: `${top}%`,
              animationDelay: `${idx * 0.35}s`,
            }}
          />
        ))}
      </div>
    );
  }

  if (mood === 'mist') {
    return (
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        <div className="km-drift absolute top-6 -left-10 w-64 h-16 rounded-full bg-white/15 blur-xl" />
        <div className="km-drift-slow absolute bottom-8 right-0 w-72 h-20 rounded-full bg-white/15 blur-xl" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      <div className="km-drift absolute -top-6 right-12 w-48 h-20 rounded-full bg-white/12 blur-2xl" />
      <div className="km-drift-slow absolute bottom-2 left-10 w-56 h-16 rounded-full bg-white/10 blur-2xl" />
    </div>
  );
}

export function WeatherHeroGraphic({ mood, compact = false }: WeatherHeroSceneProps) {
  const size = compact ? 'w-24 h-24 sm:w-28 sm:h-28' : 'w-32 h-32 sm:w-40 sm:h-40';

  if (mood === 'sunny') {
    return (
      <svg viewBox="0 0 120 120" className={`${size} shrink-0 drop-shadow-lg`} aria-hidden="true">
        <defs>
          <radialGradient id="kmSunGrad" cx="45%" cy="40%" r="60%">
            <stop offset="0%" stopColor="#FFF5B8" />
            <stop offset="55%" stopColor="#FFD24C" />
            <stop offset="100%" stopColor="#F59B1A" />
          </radialGradient>
        </defs>
        <g className="km-spin-slow">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <rect
              key={deg}
              x="56"
              y="6"
              width="8"
              height="18"
              rx="4"
              fill="#FFE073"
              opacity="0.92"
              transform={`rotate(${deg} 60 60)`}
            />
          ))}
        </g>
        <circle cx="60" cy="60" r="28" fill="url(#kmSunGrad)" className="km-float" />
      </svg>
    );
  }

  if (mood === 'night') {
    return (
      <svg viewBox="0 0 120 120" className={`${size} shrink-0 drop-shadow-lg`} aria-hidden="true">
        <defs>
          <linearGradient id="kmMoonGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FFF6C4" />
            <stop offset="100%" stopColor="#E6C96E" />
          </linearGradient>
        </defs>
        <circle cx="28" cy="30" r="3.5" fill="#FFF7C2" className="km-twinkle" />
        <circle cx="94" cy="34" r="2.8" fill="#FFF7C2" className="km-twinkle" style={{ animationDelay: '0.7s' }} />
        <circle cx="88" cy="78" r="2.2" fill="#FFF7C2" className="km-twinkle" style={{ animationDelay: '1.3s' }} />
        <path
          d="M72 26 A30 30 0 1 0 92 78 A24 24 0 1 1 72 26 Z"
          fill="url(#kmMoonGrad)"
          className="km-float"
        />
      </svg>
    );
  }

  if (mood === 'rain' || mood === 'storm') {
    return (
      <svg viewBox="0 0 120 120" className={`${size} shrink-0 drop-shadow-lg`} aria-hidden="true">
        <defs>
          <linearGradient id="kmCloudDark" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F0F5FA" />
            <stop offset="100%" stopColor={mood === 'storm' ? '#7F94AD' : '#A7BED6'} />
          </linearGradient>
        </defs>
        <g className="km-float">
          <path
            d="M32 68 H88 A16 16 0 0 0 85 36 A24 24 0 0 0 40 31 A19 19 0 0 0 32 68 Z"
            fill="url(#kmCloudDark)"
          />
        </g>
        {mood === 'storm' && (
          <path
            d="M62 66 L50 86 H61 L55 104 L76 79 H64 L72 66 Z"
            fill="#FFE15A"
            className="km-float"
            style={{ animationDuration: '1.8s' }}
          />
        )}
        <g stroke="#9BE0FF" strokeWidth="4" strokeLinecap="round">
          <line x1="38" y1="78" x2="32" y2="96" className="km-rain-drop" />
          <line x1="56" y1="78" x2="50" y2="96" className="km-rain-drop" style={{ animationDelay: '0.35s' }} />
          <line x1="76" y1="78" x2="70" y2="96" className="km-rain-drop" style={{ animationDelay: '0.65s' }} />
        </g>
      </svg>
    );
  }

  // cloudy or mist
  return (
    <svg viewBox="0 0 120 120" className={`${size} shrink-0 drop-shadow-lg`} aria-hidden="true">
      <defs>
        <radialGradient id="kmPartSun" cx="40%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#FFF5B8" />
          <stop offset="100%" stopColor="#F5A623" />
        </radialGradient>
        <linearGradient id="kmCloudLight" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#D7E5F0" />
        </linearGradient>
      </defs>
      {mood === 'cloudy' && (
        <circle cx="76" cy="40" r="20" fill="url(#kmPartSun)" className="km-float" />
      )}
      <path
        d="M28 80 H84 A16 16 0 0 0 81 48 A23 23 0 0 0 38 43 A19 19 0 0 0 28 80 Z"
        fill="url(#kmCloudLight)"
        className="km-drift"
      />
    </svg>
  );
}

export function WeatherMiniGlyph({ mood, className = 'w-7 h-7' }: { mood: WeatherMood; className?: string }) {
  if (mood === 'sunny') {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <circle cx="18" cy="18" r="8" fill="#F6B72B" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <line
            key={deg}
            x1="18"
            y1="3"
            x2="18"
            y2="7"
            stroke="#F6B72B"
            strokeWidth="2.5"
            strokeLinecap="round"
            transform={`rotate(${deg} 18 18)`}
          />
        ))}
      </svg>
    );
  }
  if (mood === 'rain' || mood === 'storm') {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path
          d="M9 21 H27 A5.5 5.5 0 0 0 26 10 A8 8 0 0 0 11 9 A6.5 6.5 0 0 0 9 21 Z"
          fill={mood === 'storm' ? '#5B708A' : '#8BA9C7'}
        />
        {mood === 'storm' ? (
          <path d="M19 20 L14 28 H18 L16 33 L23 25 H19 L22 20 Z" fill="#F6C532" />
        ) : (
          <g stroke="#2B86C5" strokeWidth="2.4" strokeLinecap="round">
            <line x1="13" y1="24" x2="11" y2="30" />
            <line x1="19" y1="24" x2="17" y2="30" />
            <line x1="25" y1="24" x2="23" y2="30" />
          </g>
        )}
      </svg>
    );
  }
  if (mood === 'night') {
    return (
      <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
        <path d="M22 7 A11 11 0 1 0 29 25 A8.5 8.5 0 1 1 22 7 Z" fill="#D9B44A" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 36 36" className={className} aria-hidden="true">
      <circle cx="23" cy="13" r="6" fill="#F6B72B" />
      <path d="M8 25 H26 A5.5 5.5 0 0 0 25 14 A8 8 0 0 0 10 13 A6.5 6.5 0 0 0 8 25 Z" fill="#B6C9DA" />
    </svg>
  );
}

export function SunArcGraphic({
  sunrise,
  sunset,
  isDay,
}: {
  sunrise: string;
  sunset: string;
  isDay: boolean;
}) {
  const hour = new Date().getHours() + new Date().getMinutes() / 60;
  const pct = isDay ? Math.min(1, Math.max(0.05, (hour - 6.5) / 11.7)) : 0.96;
  const angle = Math.PI * (1 - pct);
  const cx = 120 + Math.cos(angle) * 86;
  const cy = 96 - Math.sin(angle) * 68;

  return (
    <div className="space-y-2">
      <svg viewBox="0 0 240 112" className="w-full h-28" aria-hidden="true">
        <defs>
          <linearGradient id="kmArcGlow" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F5A623" />
            <stop offset="50%" stopColor="#FFE16A" />
            <stop offset="100%" stopColor="#E66D2E" />
          </linearGradient>
        </defs>
        <line x1="20" y1="96" x2="220" y2="96" stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
        <path
          d="M 34 96 A 86 68 0 0 1 206 96"
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.18"
          strokeWidth="3"
          strokeDasharray="6 6"
        />
        {isDay && (
          <path
            d={`M 34 96 A 86 68 0 0 1 ${cx.toFixed(1)} ${cy.toFixed(1)}`}
            fill="none"
            stroke="url(#kmArcGlow)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
        )}
        <circle
          cx={cx}
          cy={cy}
          r={isDay ? 9 : 7}
          fill={isDay ? '#FFD24C' : '#CBD5E1'}
          className={isDay ? 'km-float' : ''}
        />
        {isDay && <circle cx={cx} cy={cy} r="14" fill="#FFD24C" opacity="0.28" />}
      </svg>
      <div className="flex items-center justify-between text-xs font-mono tabular-nums opacity-85 px-1">
        <span>Sunrise {sunrise}</span>
        <span>Sunset {sunset}</span>
      </div>
    </div>
  );
}
