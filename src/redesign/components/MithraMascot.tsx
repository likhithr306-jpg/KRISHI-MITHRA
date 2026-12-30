import { useId } from 'react';

/**
 * Full-body animated Krishi Mithra mascot.
 * Friendly farm-buddy robot wearing a sunlit woven straw hat with a sprouting leaf,
 * green-and-ivory farmer tunic/chassis, golden sash, boots, waving arm, and glowing eyes.
 * Transparent background so it stands directly over Light, Dark, and Sunset themes.
 */
export default function MithraMascot({
  size = 'md',
  className = '',
}: {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}) {
  const dims =
    size === 'lg'
      ? 'w-24 h-28 sm:w-28 sm:h-32'
      : size === 'sm'
        ? 'w-12 h-14'
        : 'w-20 h-24 sm:w-[88px] sm:h-[104px]';

  const reactId = useId().replace(/:/g, '');
  const uid = `mm-${reactId}`;

  return (
    <svg
      viewBox="0 0 110 132"
      className={`${dims} ${className} select-none overflow-visible`}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-body`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3CB371" />
          <stop offset="100%" stopColor="#165734" />
        </linearGradient>
        <linearGradient id={`${uid}-head`} x1="0" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCEEE7" />
        </linearGradient>
        <linearGradient id={`${uid}-hat`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FCE07E" />
          <stop offset="60%" stopColor="#EBB434" />
          <stop offset="100%" stopColor="#C48612" />
        </linearGradient>
        <linearGradient id={`${uid}-visor`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#1D4454" />
          <stop offset="100%" stopColor="#0E2530" />
        </linearGradient>
        <linearGradient id={`${uid}-boot`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5C3B24" />
          <stop offset="100%" stopColor="#2F1C10" />
        </linearGradient>
        <radialGradient id={`${uid}-glow`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#7BF5B8" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#7BF5B8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft ambient aura */}
      <circle cx="55" cy="64" r="46" fill={`url(#${uid}-glow)`} />

      {/* Ground floating shadow */}
      <ellipse
        cx="55"
        cy="122"
        rx="28"
        ry="6.5"
        fill="#15291E"
        className="km-shadow-pulse"
      />

      {/* Full floating body */}
      <g className="km-float">
        {/* Left Leg & Boot */}
        <rect x="40" y="96" width="11" height="17" rx="5" fill="#DCEEE7" stroke="#184C38" strokeWidth="2.2" />
        <path d="M35 113 Q35 107 43 107 H50 Q53 107 53 112 V116 Q53 118 49 118 H37 Q34 118 35 113 Z" fill={`url(#${uid}-boot)`} />
        <rect x="36" y="114" width="15" height="2.2" rx="1" fill="#E8C547" />

        {/* Right Leg & Boot */}
        <rect x="59" y="96" width="11" height="17" rx="5" fill="#DCEEE7" stroke="#184C38" strokeWidth="2.2" />
        <path d="M57 112 Q57 107 60 107 H67 Q75 107 75 113 Q76 118 73 118 H61 Q57 118 57 116 Z" fill={`url(#${uid}-boot)`} />
        <rect x="59" y="114" width="15" height="2.2" rx="1" fill="#E8C547" />

        {/* Left Arm (holding a golden grain sprig) */}
        <g>
          <path d="M33 70 Q21 76 23 89" stroke="#DCEEE7" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M33 70 Q21 76 23 89" stroke="#184C38" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.22" />
          <circle cx="23" cy="90" r="6" fill="#F2B830" stroke="#9E6D08" strokeWidth="1.6" />
          {/* Golden grain sprig held in hand */}
          <g className="km-sway" style={{ transformOrigin: '21px 90px' }}>
            <path d="M21 89 Q15 76 17 65" stroke="#8C5B00" strokeWidth="2" fill="none" strokeLinecap="round" />
            <ellipse cx="14" cy="70" rx="2.8" ry="4.5" transform="rotate(-28 14 70)" fill="#F7C948" />
            <ellipse cx="20" cy="72" rx="2.8" ry="4.5" transform="rotate(28 20 72)" fill="#E6A100" />
            <ellipse cx="16" cy="64" rx="2.6" ry="4.2" transform="rotate(-10 16 64)" fill="#FFE066" />
          </g>
        </g>

        {/* Torso / Friendly Green Agri-Suit */}
        <rect
          x="33"
          y="63"
          width="44"
          height="38"
          rx="16"
          fill={`url(#${uid}-body)`}
          stroke="#124227"
          strokeWidth="2.4"
        />
        {/* Crisp curved kurta/tunic collar */}
        <path d="M44 64 Q55 72 66 64" stroke="#FFF4CF" strokeWidth="3.2" fill="none" strokeLinecap="round" />
        {/* Chest emblem circle with sprout */}
        <circle cx="55" cy="80" r="9.5" fill="#FFFFFF" fillOpacity="0.95" stroke="#E8C547" strokeWidth="2" />
        <path d="M55 86 V77" stroke="#1B5E3A" strokeWidth="2.2" strokeLinecap="round" />
        <path d="M55 81 Q49 79 49 75 Q53 76 55 80 Z" fill="#2E9E5B" />
        <path d="M55 79 Q61 77 61 73 Q57 74 55 78 Z" fill="#52C97E" />
        {/* Harvest-gold belt sash */}
        <path d="M35 91 Q55 95 75 91" stroke="#F2B830" strokeWidth="4.2" fill="none" strokeLinecap="round" />
        <rect x="51" y="89.5" width="8" height="6" rx="2" fill="#FFF2B8" stroke="#9C6B00" strokeWidth="1.2" />

        {/* Right Arm (Cheerfully waving!) */}
        <g className="km-arm-wave">
          <path d="M77 69 Q91 63 92 49" stroke="#DCEEE7" strokeWidth="9.5" strokeLinecap="round" fill="none" />
          <path d="M77 69 Q91 63 92 49" stroke="#184C38" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.22" />
          <circle cx="92" cy="48" r="6.2" fill="#F2B830" stroke="#9E6D08" strokeWidth="1.6" />
          {/* Friendly little wave motion arcs */}
          <path d="M99 42 Q103 45 101 50" stroke="#2E9E5B" strokeWidth="2" fill="none" strokeLinecap="round" opacity="0.7" />
        </g>

        {/* Neck */}
        <rect x="49" y="57" width="12" height="9" rx="3" fill="#B5CEC6" stroke="#184C38" strokeWidth="1.8" />

        {/* Head */}
        <rect
          x="27"
          y="23"
          width="56"
          height="38"
          rx="18"
          fill={`url(#${uid}-head)`}
          stroke="#164B57"
          strokeWidth="2.4"
        />
        {/* Golden ear pods */}
        <rect x="21" y="36" width="6.5" height="13" rx="3.2" fill="#F2B830" stroke="#9C6B00" strokeWidth="1.6" />
        <rect x="82.5" y="36" width="6.5" height="13" rx="3.2" fill="#F2B830" stroke="#9C6B00" strokeWidth="1.6" />
        {/* Head glossy highlight */}
        <ellipse cx="42" cy="29" rx="8" ry="2.8" fill="#FFFFFF" opacity="0.8" />

        {/* Visor Face Screen */}
        <rect x="33" y="32" width="44" height="20" rx="10" fill={`url(#${uid}-visor)`} />
        {/* Blinking glowing eyes */}
        <g className="km-blink">
          <circle cx="45" cy="42" r="4.4" fill="#7BF5B8" />
          <circle cx="46.4" cy="40.6" r="1.4" fill="#FFFFFF" />
          <circle cx="65" cy="42" r="4.4" fill="#7BF5B8" />
          <circle cx="66.4" cy="40.6" r="1.4" fill="#FFFFFF" />
        </g>
        {/* Warm rosy cheeks */}
        <ellipse cx="39.5" cy="47.5" rx="3" ry="1.6" fill="#FF9AA2" opacity="0.7" />
        <ellipse cx="70.5" cy="47.5" rx="3" ry="1.6" fill="#FF9AA2" opacity="0.7" />
        {/* Happy smile */}
        <path d="M50 55 Q55 59 60 55" stroke="#164B57" strokeWidth="2.3" fill="none" strokeLinecap="round" />

        {/* Woven Straw Farmer's Sun Hat */}
        <ellipse cx="55" cy="24" rx="32" ry="7.5" fill={`url(#${uid}-hat)`} stroke="#8C5B00" strokeWidth="2" />
        <path d="M35 23 C35 12 43 9 55 9 C67 9 75 12 75 23 Z" fill={`url(#${uid}-hat)`} stroke="#8C5B00" strokeWidth="2" />
        {/* Decorative green ribbon band on hat */}
        <path d="M35.5 21 Q55 25 74.5 21" stroke="#1B5E3A" strokeWidth="3.8" fill="none" strokeLinecap="round" />

        {/* Swaying Twin Sprout Leaf on Hat */}
        <g className="km-sway" style={{ transformOrigin: '55px 10px' }}>
          <line x1="55" y1="10" x2="55" y2="3" stroke="#165734" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M55 6 Q45 1 44 8 Q50 10 55 7 Z" fill="#2E9E5B" />
          <path d="M55 5 Q65 0 67 6 Q61 9 55 6 Z" fill="#52C97E" />
        </g>
      </g>
    </svg>
  );
}
