import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  showWordmark?: boolean;
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ 
  size = 'md', 
  showWordmark = true, 
  className = '' 
}) => {
  const iconSizes = {
    sm: 'w-5 h-5',
    md: 'w-6 h-6 sm:w-7 sm:h-7',
    lg: 'w-8 h-8 sm:w-9 sm:h-9',
    xl: 'w-10 h-10 sm:w-11 sm:h-11',
  };

  const textSizes = {
    sm: 'text-xs sm:text-sm',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl',
    xl: 'text-xl sm:text-2xl',
  };

  return (
    <div className={`inline-flex items-center space-x-2 rtl:space-x-reverse select-none shrink-0 ${className}`}>
      {/* Frameless Realistic Blue Ant Emblem (شعار النملة الواقعي باللون الأزرق بدون إطار) */}
      <div className={`${iconSizes[size]} flex items-center justify-center shrink-0 transition-transform duration-200 hover:scale-105`}>
        <svg 
          viewBox="0 0 48 48" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full block drop-shadow-[0_2px_8px_rgba(37,99,235,0.35)]"
        >
          <defs>
            {/* Realistic Sapphire-to-Cobalt Blue Gradient */}
            <linearGradient id="realisticBlueChitin" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#60a5fa" />
              <stop offset="35%" stopColor="#2563eb" />
              <stop offset="70%" stopColor="#1d4ed8" />
              <stop offset="100%" stopColor="#1e3a8a" />
            </linearGradient>

            {/* Glowing Electric Cyan Highlight Gradient */}
            <linearGradient id="blueGlowHighlight" x1="16" y1="12" x2="32" y2="36" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#1e40af" />
            </linearGradient>

            {/* Realistic Eye Facet Gradient */}
            <radialGradient id="eyeFacetGlow" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(20 12) rotate(90) scale(3 4)">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="60%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#0369a1" />
            </radialGradient>
          </defs>

          {/* 1. Realistic Articulated Left Legs (3 Segmented pairs with Coxa, Femur, Tibia & Tarsus Claw) */}
          {/* Foreleg (Front Left) */}
          <path
            d="M20 19 L13 14 L8 15 L5 19"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Midleg (Middle Left) */}
          <path
            d="M20 23 L11 23 L6 27 L3 32"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hindleg (Back Left - Long, powerful stride) */}
          <path
            d="M20 27 L12 31 L8 38 L5 44"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 2. Realistic Articulated Right Legs */}
          {/* Foreleg (Front Right) */}
          <path
            d="M28 19 L35 14 L40 15 L43 19"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Midleg (Middle Right) */}
          <path
            d="M28 23 L37 23 L42 27 L45 32"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Hindleg (Back Right - Long, powerful stride) */}
          <path
            d="M28 27 L36 31 L40 38 L43 44"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* 3. Realistic Curved Sensory Antennae with Articulated Scape & Flagellum */}
          <path
            d="M22 10.5 C19 6.5 14 4.5 10 5 C8.5 5.2 7 6 6 7.5"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          <path
            d="M26 10.5 C29 6.5 34 4.5 38 5 C39.5 5.2 41 6 42 7.5"
            stroke="url(#realisticBlueChitin)"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
          {/* Sensory Tip Nodes */}
          <circle cx="6" cy="7.5" r="1.2" fill="#38bdf8" />
          <circle cx="42" cy="7.5" r="1.2" fill="#38bdf8" />

          {/* 4. Realistic Head (Cephalic Capsule & Mandibles) */}
          {/* Mandibles (Jaws) */}
          <path d="M21.5 8 L24 5.5 L26.5 8" stroke="#1d4ed8" strokeWidth="1.4" strokeLinecap="round" />
          {/* Head Body */}
          <ellipse cx="24" cy="12.5" rx="4.8" ry="4" fill="url(#realisticBlueChitin)" />
          <ellipse cx="24" cy="11.8" rx="3.8" ry="2.8" fill="url(#blueGlowHighlight)" opacity="0.6" />
          {/* Compound Eyes (Lateral Realistic Facets) */}
          <ellipse cx="20.5" cy="11.5" rx="1.4" ry="1.9" fill="url(#eyeFacetGlow)" transform="rotate(-15 20.5 11.5)" />
          <ellipse cx="27.5" cy="11.5" rx="1.4" ry="1.9" fill="url(#eyeFacetGlow)" transform="rotate(15 27.5 11.5)" />

          {/* 5. Realistic Thorax (Pronotum, Mesonotum, Metanotum Segments) */}
          {/* Prothorax */}
          <ellipse cx="24" cy="18" rx="3.6" ry="2.6" fill="url(#realisticBlueChitin)" />
          {/* Mesothorax & Metathorax Hub */}
          <ellipse cx="24" cy="23.5" rx="4.4" ry="3.8" fill="url(#blueGlowHighlight)" />
          <path d="M20.5 23 C22.5 24 25.5 24 27.5 23" stroke="#93c5fd" strokeWidth="0.8" strokeLinecap="round" opacity="0.8" />

          {/* 6. Realistic Petiole & Post-Petiole (Narrow waist node) */}
          <ellipse cx="24" cy="28.5" rx="2.2" ry="1.6" fill="url(#realisticBlueChitin)" />

          {/* 7. Realistic Abdomen / Gaster (Segmented Chitinous Tergites) */}
          <ellipse cx="24" cy="36.5" rx="6.5" ry="7.8" fill="url(#realisticBlueChitin)" />
          {/* Tergite Segment Arches (Realistic biological bands) */}
          <path d="M19 32.5 C22 34 26 34 29 32.5" stroke="#93c5fd" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
          <path d="M18 36 C22 38 26 38 30 36" stroke="#60a5fa" strokeWidth="1.1" strokeLinecap="round" opacity="0.8" />
          <path d="M19.5 40 C22.5 41.5 25.5 41.5 28.5 40" stroke="#3b82f6" strokeWidth="1" strokeLinecap="round" opacity="0.7" />

          {/* Realistic Intelligence Core Pulse / Dorsal Shimmer */}
          <ellipse cx="24" cy="35" rx="2.4" ry="3.2" fill="#38bdf8" opacity="0.85" />
          <circle cx="24" cy="35" r="1.2" fill="#ffffff" />
        </svg>
      </div>

      {/* Wordmark (Seamless, zero-space between letters 'promtai') */}
      {showWordmark && (
        <div className="flex items-center font-sans tracking-tight font-black shrink-0 leading-none" dir="ltr">
          <span className={`${textSizes[size]} text-slate-950 dark:text-white font-extrabold`}>promt</span>
          <span className={`${textSizes[size]} text-blue-600 dark:text-blue-400 font-black`}>ai</span>
        </div>
      )}
    </div>
  );
};

