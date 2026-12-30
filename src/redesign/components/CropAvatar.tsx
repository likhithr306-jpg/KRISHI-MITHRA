import type { CropCategoryId } from '../data/cropCatalog';

/**
 * Glossy 3D-feel animated SVG avatars matching FeatureAvatar.tsx
 * for crop categories and all 21 individual crops in Start New Farming Plan.
 */

export function CropCategoryAvatar({
  category,
  size = 'lg',
}: {
  category: CropCategoryId;
  size?: 'md' | 'lg';
}) {
  const dim = size === 'lg' ? 'w-16 h-16' : 'w-14 h-14';
  const id = `cca-${category}-${size}`;

  return (
    <div
      className={`relative ${dim} shrink-0 rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2 overflow-hidden`}
    >
      {category === 'vegetables' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE6E0" />
              <stop offset="100%" stopColor="#F8BDB0" />
            </linearGradient>
            <radialGradient id={`${id}-tom`} cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FF7A66" />
              <stop offset="100%" stopColor="#BF2A1F" />
            </radialGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
          <g className="km-sway">
            {/* Green chilli peeking */}
            <path d="M41 24 Q52 29 48 45 Q44 47 42 42 Q43 32 37 26 Z" fill="#2A9658" />
            <path d="M40 24 Q41 18 44 17" stroke="#185231" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          </g>
          <g className="km-float">
            <circle cx="29" cy="36" r="15" fill={`url(#${id}-tom)`} />
            <ellipse cx="23" cy="30" rx="4" ry="2.5" fill="#FFFFFF" opacity="0.35" transform="rotate(-25 23 30)" />
            <path d="M29 21 Q25 16 20 20 Q25 22 29 22 Q33 22 38 19 Q33 16 29 21 Z" fill="#1F7A43" />
            <path d="M29 21 L29 15" stroke="#14542D" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {category === 'cereals' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFF6D1" />
              <stop offset="100%" stopColor="#F2CE72" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
          <g className="km-sway">
            <path d="M24 52 Q24 32 31 14" stroke="#8C5B00" strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M39 52 Q40 33 35 16" stroke="#8C5B00" strokeWidth="2.6" fill="none" strokeLinecap="round" />
            {/* Left golden wheat grains */}
            <ellipse cx="24" cy="24" rx="4.5" ry="7" transform="rotate(-32 24 24)" fill="#E6A100" />
            <ellipse cx="33" cy="20" rx="4.2" ry="6.5" transform="rotate(28 33 20)" fill="#F7C948" />
            <ellipse cx="22" cy="34" rx="4.5" ry="7" transform="rotate(-35 22 34)" fill="#D48D00" />
            <ellipse cx="32" cy="30" rx="4.5" ry="7" transform="rotate(30 32 30)" fill="#F2B824" />
            <ellipse cx="42" cy="29" rx="4" ry="6.5" transform="rotate(32 42 29)" fill="#D48D00" />
            <ellipse cx="40" cy="38" rx="4" ry="6.5" transform="rotate(36 40 38)" fill="#E6A100" />
          </g>
        </svg>
      )}

      {category === 'fruits' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#E1F7E7" />
              <stop offset="100%" stopColor="#9EDBB4" />
            </linearGradient>
            <radialGradient id={`${id}-mango`} cx="35%" cy="30%" r="75%">
              <stop offset="0%" stopColor="#FFE169" />
              <stop offset="65%" stopColor="#F5A623" />
              <stop offset="100%" stopColor="#D96B27" />
            </radialGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
          <g className="km-bounce-soft">
            <path d="M18 35 C18 20 34 15 41 26 C46 34 40 48 27 49 C20 49 17 42 18 35 Z" fill={`url(#${id}-mango)`} />
            <ellipse cx="26" cy="28" rx="4" ry="2.2" fill="#FFFFFF" opacity="0.4" transform="rotate(-30 26 28)" />
            <path d="M31 19 Q38 11 46 15 Q40 22 31 19 Z" fill="#1E7B48" />
          </g>
          <g className="km-float" style={{ animationDelay: '0.4s' }}>
            <circle cx="44" cy="41" r="10" fill="#D93848" />
            <path d="M41 31 L44 27 L47 31 Z" fill="#B52B39" />
            <circle cx="41" cy="38" r="2.2" fill="#FFFFFF" opacity="0.35" />
          </g>
        </svg>
      )}

      {category === 'flowers' && (
        <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
          <defs>
            <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#F3EBFF" />
              <stop offset="100%" stopColor="#D2BAFA" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
          <g className="km-spin-slow" style={{ transformOrigin: '32px 32px', animationDuration: '18s' }}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <ellipse
                key={angle}
                cx="32"
                cy="18"
                rx="6.5"
                ry="10"
                fill={angle % 90 === 0 ? '#FF8A00' : '#FFB72B'}
                transform={`rotate(${angle} 32 32)`}
              />
            ))}
          </g>
          <circle cx="32" cy="32" r="8.5" fill="#B84B00" />
          <circle cx="32" cy="32" r="5" fill="#FFE066" className="km-twinkle" />
        </svg>
      )}
    </div>
  );
}

export function CropItemAvatar({ cropId }: { cropId: string }) {
  const id = `cia-${cropId}`;

  const wrap = (bgStart: string, bgEnd: string, content: React.ReactNode) => (
    <div className="relative w-14 h-14 shrink-0 rounded-2xl shadow-md transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-2 overflow-hidden">
      <svg viewBox="0 0 64 64" className="w-full h-full" aria-hidden="true">
        <defs>
          <linearGradient id={`${id}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={bgStart} />
            <stop offset="100%" stopColor={bgEnd} />
          </linearGradient>
        </defs>
        <rect width="64" height="64" rx="16" fill={`url(#${id}-bg)`} />
        {content}
      </svg>
    </div>
  );

  switch (cropId) {
    // --- VEGETABLES ---
    case 'tomato':
      return wrap('#FFE5E0', '#F7B5AA', (
        <g className="km-float">
          <circle cx="32" cy="36" r="16" fill="#D93226" />
          <circle cx="25" cy="29" r="3.5" fill="#FFFFFF" opacity="0.35" />
          <path d="M32 20 Q27 14 21 19 Q27 22 32 21 Q37 22 43 19 Q37 14 32 20 Z" fill="#1F7A43" />
          <path d="M32 20 L32 13" stroke="#14542D" strokeWidth="3" strokeLinecap="round" />
        </g>
      ));

    case 'onion':
      return wrap('#F9E4EC', '#E3B0C6', (
        <g className="km-sway">
          <path d="M30 22 Q29 12 24 10 M34 22 Q36 12 40 11" stroke="#4D8C57" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M32 19 C43 26 48 34 46 43 C44 50 38 52 32 52 C26 52 20 50 18 43 C16 34 21 26 32 19 Z" fill="#9E3B68" />
          <path d="M32 22 C37 28 39 36 37 47" stroke="#C76A94" strokeWidth="2.5" fill="none" opacity="0.65" />
          <path d="M32 22 C27 28 25 36 27 47" stroke="#F0BBD3" strokeWidth="2.5" fill="none" opacity="0.65" />
        </g>
      ));

    case 'chilli':
      return wrap('#E3F7E8', '#A5DFB6', (
        <g className="km-sway">
          <path d="M36 16 Q42 12 46 16" stroke="#185431" strokeWidth="3" fill="none" strokeLinecap="round" />
          <path d="M36 17 C24 22 18 35 20 49 C26 46 37 37 40 23 C41 19 39 16 36 17 Z" fill="#23964E" />
          <path d="M31 24 Q24 33 23 42" stroke="#9BE8B5" strokeWidth="2.2" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>
      ));

    case 'brinjal':
      return wrap('#F1E6FA', '#CDB2EB', (
        <g className="km-float">
          <path d="M34 19 C41 25 46 39 40 47 C34 54 21 51 19 41 C18 33 26 25 34 19 Z" fill="#5D2A8A" />
          <ellipse cx="27" cy="40" rx="3" ry="6" fill="#B282E0" opacity="0.45" transform="rotate(-20 27 40)" />
          <path d="M31 18 Q36 11 43 16 Q38 22 33 25 Z" fill="#2B8A4E" />
          <path d="M36 15 L39 10" stroke="#1B5E34" strokeWidth="2.5" strokeLinecap="round" />
        </g>
      ));

    case 'cabbage':
      return wrap('#E4F7E6', '#AEDEB5', (
        <g className="km-bounce-soft">
          <circle cx="32" cy="34" r="18" fill="#2E8A49" />
          <circle cx="32" cy="34" r="13.5" fill="#5BC478" />
          <circle cx="32" cy="34" r="9" fill="#9EE5AE" />
          <path d="M22 28 Q32 36 42 28 M24 41 Q32 34 40 41" stroke="#246B38" strokeWidth="2" fill="none" opacity="0.6" />
        </g>
      ));

    case 'potato':
      return wrap('#F5ECDF', '#D9C0A0', (
        <g className="km-float">
          <ellipse cx="32" cy="35" rx="18" ry="13" transform="rotate(-18 32 35)" fill="#C68E4E" />
          <ellipse cx="27" cy="30" rx="5" ry="2.5" transform="rotate(-18 27 30)" fill="#E3B983" opacity="0.6" />
          <circle cx="24" cy="38" r="1.8" fill="#8C5B28" />
          <circle cx="38" cy="32" r="2" fill="#8C5B28" />
          <circle cx="34" cy="40" r="1.5" fill="#8C5B28" />
        </g>
      ));

    // --- CEREALS & MILLETS ---
    case 'paddy':
      return wrap('#F2F7D9', '#CBE08D', (
        <g className="km-sway">
          <path d="M18 52 Q26 28 48 16" stroke="#806900" strokeWidth="3" fill="none" strokeLinecap="round" />
          {[24, 30, 36, 42].map((x, idx) => (
            <ellipse
              key={x}
              cx={x}
              cy={34 - idx * 4.5}
              rx="3.8"
              ry="6"
              transform={`rotate(${-30 + idx * 12} ${x} ${34 - idx * 4.5})`}
              fill={idx % 2 === 0 ? '#E8B823' : '#F7D85C'}
            />
          ))}
          <path d="M18 52 Q36 42 50 48" stroke="#3D8C40" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ));

    case 'ragi':
      return wrap('#F6E8E2', '#D8B4A6', (
        <g className="km-sway">
          <path d="M32 54 V30" stroke="#4D7A32" strokeWidth="3.5" strokeLinecap="round" />
          {/* Characteristic finger-like millet ears */}
          <path d="M32 30 Q18 22 22 14" stroke="#8A3420" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M32 30 Q26 16 32 12" stroke="#A64129" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M32 30 Q39 16 42 15" stroke="#8A3420" strokeWidth="5" fill="none" strokeLinecap="round" />
          <path d="M32 30 Q45 24 44 19" stroke="#A64129" strokeWidth="4.5" fill="none" strokeLinecap="round" />
        </g>
      ));

    case 'maize':
      return wrap('#FFF5CE', '#F2D06B', (
        <g className="km-float">
          <ellipse cx="32" cy="30" rx="9" ry="17" transform="rotate(-12 32 30)" fill="#F7C21E" />
          <path d="M26 24 H37 M25 30 H38 M26 36 H37" stroke="#C78A00" strokeWidth="1.8" strokeDasharray="2 2.5" />
          <path d="M21 50 Q16 32 28 32 Q24 44 26 50 Z" fill="#2E8A49" />
          <path d="M41 50 Q48 32 35 33 Q39 44 37 50 Z" fill="#46AD62" />
        </g>
      ));

    case 'jowar':
      return wrap('#FDF3DF', '#E8CB94', (
        <g className="km-sway">
          <path d="M32 54 V28" stroke="#4D7A32" strokeWidth="3.5" strokeLinecap="round" />
          <ellipse cx="32" cy="24" rx="11" ry="13" fill="#D9A84E" />
          <circle cx="28" cy="20" r="2.6" fill="#FFF3CC" />
          <circle cx="35" cy="21" r="2.6" fill="#FFF3CC" />
          <circle cx="31" cy="27" r="2.6" fill="#FFF3CC" />
          <circle cx="37" cy="28" r="2.2" fill="#F2DC9B" />
          <circle cx="26" cy="27" r="2.2" fill="#F2DC9B" />
        </g>
      ));

    case 'bajra':
      return wrap('#EFF4E3', '#C4D4A3', (
        <g className="km-sway">
          <path d="M32 54 V34" stroke="#537D36" strokeWidth="3.5" strokeLinecap="round" />
          <rect x="26" y="12" width="12" height="30" rx="6" fill="#8C8356" />
          <path d="M28 18 H36 M28 24 H36 M28 30 H36 M28 36 H36" stroke="#D9CFA0" strokeWidth="2" strokeDasharray="1.8 2.2" />
        </g>
      ));

    // --- FRUITS ---
    case 'banana':
      return wrap('#FFF9D6', '#F5E07A', (
        <g className="km-bounce-soft">
          <path d="M18 40 C24 49 41 47 47 26 C47 22 45 20 43 20 C40 31 31 40 19 36 C16 36 16 38 18 40 Z" fill="#F7C927" />
          <path d="M22 33 C28 41 42 38 45 21 C45 18 43 16 41 17 C38 26 30 33 22 30 Z" fill="#FFE052" />
          <circle cx="43" cy="18" r="2.2" fill="#6E4A16" />
        </g>
      ));

    case 'mango':
      return wrap('#FFF1CF', '#F5C169', (
        <g className="km-float">
          <path d="M22 35 C21 19 36 15 43 25 C49 34 44 49 30 50 C22 50 22 42 22 35 Z" fill="#F5A623" />
          <path d="M22 35 C22 25 28 21 33 21 C28 30 27 42 30 49 C24 49 22 42 22 35 Z" fill="#FFD94D" opacity="0.7" />
          <path d="M31 18 Q39 10 47 14 Q41 21 31 18 Z" fill="#1F7A43" />
        </g>
      ));

    case 'papaya':
      return wrap('#FFEBD6', '#F5C28E', (
        <g className="km-float">
          <ellipse cx="32" cy="34" rx="14" ry="19" fill="#E88D2A" />
          <ellipse cx="32" cy="34" rx="8.5" ry="13" fill="#FF6B2B" />
          <circle cx="30" cy="30" r="1.8" fill="#2A1F1A" />
          <circle cx="34" cy="33" r="1.8" fill="#2A1F1A" />
          <circle cx="31" cy="37" r="1.8" fill="#2A1F1A" />
          <circle cx="34" cy="40" r="1.6" fill="#2A1F1A" />
        </g>
      ));

    case 'pomegranate':
      return wrap('#FDE5E9', '#F0A8B5', (
        <g className="km-bounce-soft">
          <path d="M27 19 L32 13 L37 19 Z" fill="#B52B3C" />
          <circle cx="32" cy="36" r="16" fill="#CC2E43" />
          <ellipse cx="26" cy="29" rx="4" ry="2.2" fill="#FFFFFF" opacity="0.35" transform="rotate(-28 26 29)" />
          <circle cx="36" cy="40" r="2.2" fill="#FF8C9C" />
          <circle cx="40" cy="35" r="2" fill="#FF8C9C" />
        </g>
      ));

    case 'watermelon':
      return wrap('#E3F7E9', '#A3DFB6', (
        <g className="km-bounce-soft">
          <path d="M12 28 A22 22 0 0 0 52 28 Z" fill="#1D7A3E" />
          <path d="M16 28 A18 18 0 0 0 48 28 Z" fill="#F24B59" />
          <circle cx="25" cy="34" r="1.8" fill="#261810" />
          <circle cx="32" cy="38" r="1.8" fill="#261810" />
          <circle cx="39" cy="34" r="1.8" fill="#261810" />
        </g>
      ));

    // --- FLOWERS & CASH CROPS ---
    case 'marigold':
      return wrap('#FFF0D6', '#F7C87E', (
        <g>
          <g className="km-spin-slow" style={{ transformOrigin: '32px 32px', animationDuration: '16s' }}>
            {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
              <ellipse
                key={angle}
                cx="32"
                cy="18"
                rx="6.2"
                ry="9.5"
                fill={angle % 90 === 0 ? '#FF8000' : '#FFB72B'}
                transform={`rotate(${angle} 32 32)`}
              />
            ))}
          </g>
          <circle cx="32" cy="32" r="7.5" fill="#B84B00" />
          <circle cx="32" cy="32" r="4" fill="#FFE066" />
        </g>
      ));

    case 'jasmine':
      return wrap('#EBF6EE', '#BFE3C9', (
        <g className="km-spin-slow" style={{ transformOrigin: '32px 32px', animationDuration: '20s' }}>
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <ellipse
              key={angle}
              cx="32"
              cy="19"
              rx="6"
              ry="10"
              fill="#FFFFFF"
              stroke="#DCE9DE"
              strokeWidth="1"
              transform={`rotate(${angle} 32 32)`}
            />
          ))}
          <circle cx="32" cy="32" r="5" fill="#F5D358" />
        </g>
      ));

    case 'sugarcane':
      return wrap('#EAF7DF', '#BDE09F', (
        <g className="km-sway">
          <rect x="24" y="14" width="7" height="38" rx="3" fill="#639E3C" />
          <line x1="23" y1="26" x2="32" y2="26" stroke="#3D6B22" strokeWidth="2.5" />
          <line x1="23" y1="38" x2="32" y2="38" stroke="#3D6B22" strokeWidth="2.5" />
          <rect x="35" y="18" width="7" height="34" rx="3" fill="#82BA54" />
          <line x1="34" y1="30" x2="43" y2="30" stroke="#4D7E2B" strokeWidth="2.5" />
          <path d="M27 14 Q14 10 12 20" stroke="#2E7D32" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      ));

    case 'arecanut':
      return wrap('#E8F4E5', '#B0D6A8', (
        <g className="km-float">
          <path d="M32 14 V26" stroke="#1E5E34" strokeWidth="3" strokeLinecap="round" />
          <ellipse cx="24" cy="36" rx="8" ry="11" fill="#D47420" />
          <ellipse cx="40" cy="36" rx="8" ry="11" fill="#E3902E" />
          <ellipse cx="32" cy="40" rx="8" ry="11" fill="#B85D16" />
          <path d="M24 27 Q32 22 40 27" stroke="#2A7C43" strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
      ));

    case 'cotton':
      return wrap('#ECF2F8', '#C4D7E8', (
        <g className="km-float">
          <path d="M32 52 V38" stroke="#4D7A32" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M20 38 Q32 48 44 38 Q36 42 32 36 Q28 42 20 38 Z" fill="#6E4B28" />
          <circle cx="24" cy="29" r="9" fill="#FFFFFF" />
          <circle cx="40" cy="29" r="9" fill="#FFFFFF" />
          <circle cx="32" cy="23" r="10.5" fill="#F8FAFC" />
        </g>
      ));

    default:
      return wrap('#E1F7E7', '#9EDEB2', (
        <g className="km-sway">
          <path d="M32 48 V24" stroke="#1B5E3A" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M32 36 Q18 32 18 22 Q27 25 32 35 Z" fill="#2E9E5B" />
          <path d="M32 31 Q46 27 46 17 Q37 20 32 30 Z" fill="#49C478" />
        </g>
      ));
  }
}
