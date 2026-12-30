import type { ViewId } from '../types';

/**
 * Glossy 3D-feel animated SVG micro-avatars for Overview feature cards.
 * Designed to read immediately for both educated and rural/semi-literate farmers.
 */
export default function FeatureAvatar({ view }: { view: ViewId }) {
  const idPrefix = `fa-${view}`;

  return (
    <div className="relative w-14 h-14 shrink-0 rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2 overflow-hidden">
      {view === 'plan' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E1F7E7" />
              <stop offset="100%" stopColor="#9EDEB2" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <circle cx="48" cy="16" r="6" fill="#FDE08D" className="km-float" />
          <path d="M10 50 Q32 40 54 50 V56 H10 Z" fill="#6E4427" />
          <g className="km-sway">
            <path d="M32 47 V25" stroke="#1B5E3A" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M32 37 Q18 33 17 22 Q27 25 32 36 Z" fill="#2E9E5B" />
            <path d="M32 32 Q46 28 47 17 Q37 20 32 31 Z" fill="#49C478" />
          </g>
        </svg>
      )}

      {view === 'disease' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE6DD" />
              <stop offset="100%" stopColor="#F9BFA9" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-leaf`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#72E59B" />
              <stop offset="100%" stopColor="#1B7D49" />
            </radialGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-sway">
            <path d="M32 49 C16 44 15 24 32 13 C49 24 48 44 32 49 Z" fill={`url(#${idPrefix}-leaf)`} />
            <path d="M32 18 V49" stroke="#D5FBE1" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
          </g>
          {/* Floating magnifying lens */}
          <g className="km-float" style={{ animationDuration: '3.2s' }}>
            <circle cx="43" cy="39" r="9" fill="#FFFDF9" fillOpacity="0.85" stroke="#C0392B" strokeWidth="3" />
            <line x1="49" y1="45" x2="55" y2="51" stroke="#8C261B" strokeWidth="3.5" strokeLinecap="round" />
            <circle cx="40.5" cy="36.5" r="2.2" fill="#FFFFFF" opacity="0.9" />
          </g>
        </svg>
      )}

      {view === 'support' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DCEEFF" />
              <stop offset="100%" stopColor="#A9CCF2" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-pin`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#2F72B8" />
              <stop offset="100%" stopColor="#163E6C" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <ellipse cx="32" cy="48" rx="14" ry="5" fill="#2B6299" opacity="0.22" className="km-ripple" />
          <g className="km-float">
            <path d="M32 12 C21 12 14 20 14 30 C14 42 32 54 32 54 C32 54 50 42 50 30 C50 20 43 12 32 12 Z" fill={`url(#${idPrefix}-pin)`} />
            <circle cx="32" cy="29" r="8" fill="#FDE08D" />
            <path d="M29 29 H35 M32 26 V32" stroke="#163E6C" strokeWidth="2.4" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {view === 'soil' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F5EBDC" />
              <stop offset="100%" stopColor="#DEC5A4" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-liq`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#5CD896" />
              <stop offset="100%" stopColor="#1E7B48" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          {/* Soil base */}
          <path d="M10 50 Q32 41 54 50 V56 H10 Z" fill="#6E4427" />
          {/* 3D Flask */}
          <path d="M26 14 H38 V26 L47 45 Q48 49 44 49 H20 Q16 49 17 45 L26 26 Z" fill="#FFFFFF" fillOpacity="0.9" stroke="#7A5233" strokeWidth="2" />
          <path d="M21 38 Q32 34 43 38 L45 45 Q46 47 43 47 H21 Q18 47 19 45 Z" fill={`url(#${idPrefix}-liq)`} />
          <circle cx="28" cy="41" r="2.2" fill="#D5FBE1" className="km-float" />
          <circle cx="36" cy="34" r="2" fill="#FDE08D" className="km-float" style={{ animationDelay: '0.6s' }} />
          <circle cx="32" cy="24" r="1.8" fill="#5CD896" className="km-float" style={{ animationDelay: '1.1s' }} />
        </svg>
      )}

      {view === 'chat' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DCF4EE" />
              <stop offset="100%" stopColor="#9EDFD2" />
            </linearGradient>
            <radialGradient id={`${idPrefix}-head`} cx="35%" cy="28%" r="75%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#CFE6F2" />
            </radialGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-float">
            {/* Antenna leaf */}
            <path d="M32 14 Q36 6 42 10 Q38 16 32 14 Z" fill="#2E9E5B" />
            <line x1="32" y1="14" x2="32" y2="20" stroke="#1E5288" strokeWidth="2.5" strokeLinecap="round" />
            {/* Friendly Bot Avatar */}
            <rect x="14" y="20" width="36" height="28" rx="12" fill={`url(#${idPrefix}-head)`} stroke="#1D5A63" strokeWidth="2" />
            <rect x="19" y="26" width="26" height="14" rx="7" fill="#18364A" />
            <circle cx="26" cy="33" r="3" fill="#7BF5B8" className="km-twinkle" />
            <circle cx="38" cy="33" r="3" fill="#7BF5B8" className="km-twinkle" style={{ animationDelay: '0.25s' }} />
            <path d="M27 43 Q32 46 37 43" stroke="#1D5A63" strokeWidth="2.2" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {view === 'market' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6CC" />
              <stop offset="100%" stopColor="#F5D376" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          {/* Rising 3D bars */}
          <rect x="13" y="34" width="9" height="18" rx="3" fill="#5CC486" />
          <rect x="27" y="26" width="9" height="26" rx="3" fill="#2A9658" />
          <rect x="41" y="18" width="9" height="34" rx="3" fill="#145A32" />
          {/* Floating golden coin */}
          <g className="km-bounce-soft">
            <circle cx="22" cy="18" r="7.5" fill="#F2B729" stroke="#9C6B00" strokeWidth="1.8" />
            <text x="22" y="21.5" textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#5E3E00">₹</text>
          </g>
        </svg>
      )}

      {view === 'rentals' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#DCF4F4" />
              <stop offset="100%" stopColor="#9ED4D6" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <circle cx="38" cy="14" r="2.8" fill="#FFFFFF" opacity="0.85" className="km-puff" />
          <g className="km-bounce-soft">
            <rect x="37" y="18" width="3.5" height="10" rx="1.5" fill="#2A3B47" />
            <rect x="15" y="22" width="18" height="16" rx="3" fill="#D94538" />
            <rect x="18" y="25" width="10" height="8" rx="1.5" fill="#C9EDF5" />
            <rect x="31" y="27" width="19" height="12" rx="3" fill="#E65A4C" />
          </g>
          <g className="km-spin-slow" style={{ transformOrigin: '22px 44px' }}>
            <circle cx="22" cy="44" r="9.5" fill="#1F2E36" />
            <circle cx="22" cy="44" r="4" fill="#F4C948" />
          </g>
          <g className="km-spin-slow" style={{ transformOrigin: '44px 46px' }}>
            <circle cx="44" cy="46" r="7" fill="#1F2E36" />
            <circle cx="44" cy="46" r="3" fill="#F4C948" />
          </g>
        </svg>
      )}

      {view === 'schemes' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E1F5E8" />
              <stop offset="100%" stopColor="#9EDBB4" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-float" style={{ animationDuration: '5.5s' }}>
            {/* Dome pillar building */}
            <polygon points="32,12 12,24 52,24" fill="#1B5E3A" />
            <rect x="16" y="26" width="6" height="18" rx="2" fill="#2A7C4F" />
            <rect x="29" y="26" width="6" height="18" rx="2" fill="#2A7C4F" />
            <rect x="42" y="26" width="6" height="18" rx="2" fill="#2A7C4F" />
            <rect x="12" y="45" width="40" height="5" rx="2.5" fill="#144A2D" />
            <circle cx="32" cy="19" r="3" fill="#FDE08D" />
          </g>
        </svg>
      )}

      {view === 'journal' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FBEBE2" />
              <stop offset="100%" stopColor="#E7BDAA" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-float" style={{ animationDuration: '4.5s' }}>
            <rect x="16" y="13" width="32" height="39" rx="6" fill="#8C4227" />
            <rect x="21" y="13" width="24" height="39" rx="3" fill="#FFFDF9" />
            <line x1="25" y1="24" x2="41" y2="24" stroke="#D9A189" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="25" y1="32" x2="41" y2="32" stroke="#D9A189" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="25" y1="40" x2="35" y2="40" stroke="#D9A189" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="44" cy="42" r="7" fill="#2E9E5B" />
            <path d="M41 42 L43 44 L47 40" stroke="#FFFFFF" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {view === 'weather' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#D7EFFF" />
              <stop offset="100%" stopColor="#8ECBF5" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-spin-slow" style={{ transformOrigin: '38px 23px' }}>
            <circle cx="38" cy="23" r="10" fill="#FDB827" />
          </g>
          <path
            d="M16 44 H46 A9 9 0 0 0 44 26 A12 12 0 0 0 21 24 A10 10 0 0 0 16 44 Z"
            fill="#FFFFFF"
            className="km-drift"
          />
        </svg>
      )}

      {view === 'settings' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EAE6DF" />
              <stop offset="100%" stopColor="#CFC7BA" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-spin-slow" style={{ transformOrigin: '32px 32px', animationDuration: '16s' }}>
            <circle cx="32" cy="32" r="12" fill="none" stroke="#3D3128" strokeWidth="7" strokeDasharray="6 4.5" />
            <circle cx="32" cy="32" r="8" fill="#5A4B3E" />
            <circle cx="32" cy="32" r="4" fill="#F4C948" />
          </g>
        </svg>
      )}

      {view === 'finance' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${idPrefix}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#EFE9FB" />
              <stop offset="100%" stopColor="#CBB7F0" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${idPrefix}-bg)`} />
          <g className="km-float" style={{ animationDuration: '4.2s' }}>
            <rect x="16" y="12" width="32" height="40" rx="7" fill="#4E3580" />
            <rect x="21" y="17" width="22" height="10" rx="3" fill="#D5F5E3" />
            <circle cx="24" cy="34" r="3" fill="#FDE08D" />
            <circle cx="32" cy="34" r="3" fill="#FFFFFF" opacity="0.85" />
            <circle cx="40" cy="34" r="3" fill="#FFFFFF" opacity="0.85" />
            <circle cx="24" cy="43" r="3" fill="#FFFFFF" opacity="0.85" />
            <circle cx="32" cy="43" r="3" fill="#FFFFFF" opacity="0.85" />
            <rect x="37" y="40" width="6" height="6" rx="1.8" fill="#6AD199" />
          </g>
        </svg>
      )}
    </div>
  );
}
