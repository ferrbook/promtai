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
    sm: 'w-6 h-6',
    md: 'w-7 h-7 sm:w-8 sm:h-8',
    lg: 'w-9 h-9 sm:w-10 sm:h-10',
    xl: 'w-11 h-11 sm:w-12 sm:h-12',
  };

  const textSizes = {
    sm: 'text-sm sm:text-base',
    md: 'text-base sm:text-lg',
    lg: 'text-lg sm:text-xl',
    xl: 'text-xl sm:text-2xl',
  };

  return (
    <div className={`inline-flex items-center space-x-2.5 rtl:space-x-reverse select-none shrink-0 ${className}`}>
      {/* Pure Calm Clean Logo Vector (100% borderless, shadowless, natural SVG) */}
      <div className={`${iconSizes[size]} flex items-center justify-center shrink-0`}>
        <svg 
          viewBox="0 0 40 40" 
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full block"
        >
          <defs>
            {/* Subtle Gradient for the Architecture Prism */}
            <linearGradient id="promtGradient1" x1="6" y1="6" x2="34" y2="34" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#4f46e5" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#06b6d4" />
            </linearGradient>
            <linearGradient id="promtGradient2" x1="12" y1="12" x2="28" y2="28" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#10b981" />
            </linearGradient>
          </defs>

          {/* Clean Modern Architectural Core (The Developer Flow Nexus) */}
          <path
            d="M20 4L33.8564 12V28L20 36L6.14359 28V12L20 4Z"
            fill="url(#promtGradient1)"
            fillOpacity="0.12"
            stroke="url(#promtGradient1)"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />

          {/* Inner Clean-Room Blueprint Structure */}
          <path
            d="M20 12L28 16.5V23.5L20 28L12 23.5V16.5L20 12Z"
            stroke="url(#promtGradient2)"
            strokeWidth="2"
            strokeLinejoin="round"
          />

          {/* Code Synthesis Vertex Nodes */}
          <circle cx="20" cy="4" r="2" fill="#4f46e5" />
          <circle cx="33.8564" cy="12" r="2" fill="#6366f1" />
          <circle cx="33.8564" cy="28" r="2" fill="#06b6d4" />
          <circle cx="20" cy="36" r="2" fill="#10b981" />
          <circle cx="6.14359" cy="28" r="2" fill="#6366f1" />
          <circle cx="6.14359" cy="12" r="2" fill="#4f46e5" />

          {/* Center Catalyst Spark */}
          <circle cx="20" cy="20" r="2.5" fill="#f59e0b" />
        </svg>
      </div>

      {/* Wordmark (Spacious, anti-overlapping typography) */}
      {showWordmark && (
        <div className="flex items-center space-x-1 font-sans tracking-tight font-black shrink-0" dir="ltr">
          <span className={`${textSizes[size]} text-slate-950 dark:text-white leading-none`}>promt</span>
          <span className={`${textSizes[size]} text-indigo-600 dark:text-indigo-400 leading-none`}>ai</span>
          <span className="ml-1 text-[9px] font-mono font-bold uppercase px-1 py-0.2 rounded bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 leading-none">
            v2
          </span>
        </div>
      )}
    </div>
  );
};
