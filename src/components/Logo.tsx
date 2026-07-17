import React from 'react';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  light?: boolean;
}

export default function Logo({ size = 'md', showText = true, light = false }: LogoProps) {
  // Dimensions based on size
  const svgSizes = {
    sm: { w: 'w-10', h: 'h-10', textTitle: 'text-base', textSub: 'text-[9px]' },
    md: { w: 'w-20', h: 'h-20', textTitle: 'text-xl', textSub: 'text-[11px]' },
    lg: { w: 'w-48', h: 'h-48', textTitle: 'text-3xl', textSub: 'text-xs' }
  };

  const current = svgSizes[size];

  return (
    <div className={`flex flex-col items-center justify-center text-center select-none ${light ? 'text-white' : 'text-slate-900 dark:text-white'}`}>
      
      {/* Golden Ganesha "S" Emblem */}
      <div className={`relative ${current.w} ${current.h} flex items-center justify-center`}>
        <svg 
          viewBox="0 0 100 100" 
          className="w-full h-full drop-shadow-[0_4px_6px_rgba(183,138,2,0.3)]"
          fill="none" 
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            {/* Rich multi-stop gold gradient for majestic look */}
            <linearGradient id="logoGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFF2B2" />
              <stop offset="30%" stopColor="#F9C846" />
              <stop offset="70%" stopColor="#D4AF37" />
              <stop offset="100%" stopColor="#8C6D12" />
            </linearGradient>
            
            {/* Soft inner glow gradient */}
            <radialGradient id="goldGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#F9C846" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#121212" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Background Glow (only for lg size) */}
          {size === 'lg' && (
            <circle cx="50" cy="50" r="48" fill="url(#goldGlow)" />
          )}

          {/* Golden dotted border circle */}
          <circle 
            cx="50" 
            cy="50" 
            r="44" 
            stroke="url(#logoGold)" 
            strokeWidth="1.5" 
            strokeDasharray="2 3" 
            opacity="0.85"
          />

          {/* Majestic E-Shopy Shopping Bag + Speed Swoosh + Sparkle Vector Composition */}
          <g>
            {/* Dynamic Speed Swoosh/Orbit behind the bag */}
            <path 
              d="M 20 62 C 35 72, 68 70, 78 52 C 82 44, 80 38, 74 38 C 65 38, 32 54, 20 62 Z" 
              fill="url(#logoGold)" 
              opacity="0.25" 
            />
            
            {/* Glowing Orbit Dash Line */}
            <path 
              d="M 16 56 C 26 68, 74 68, 84 46 C 87 39, 82 32, 74 32 C 64 32, 38 45, 20 51" 
              fill="none" 
              stroke="url(#logoGold)" 
              strokeWidth="1.2" 
              strokeDasharray="4 2" 
              opacity="0.6" 
            />

            {/* Shopping Bag Handle on top of the 'E' */}
            <path 
              d="M 41 36 C 41 20, 59 20, 59 36" 
              fill="none" 
              stroke="url(#logoGold)" 
              strokeWidth="4" 
              strokeLinecap="round" 
            />

            {/* Premium Stylized Modern letter 'E' as Bag Body */}
            <path 
              d="M 38 36 L 62 36 C 65 36, 65 41, 62 41 L 44 41 L 44 49 L 58 49 C 61 49, 61 54, 58 54 L 44 54 L 44 62 L 62 62 C 65 62, 65 67, 62 67 L 38 67 C 35 67, 33 65, 33 62 L 33 41 C 33 38, 35 36, 38 36 Z" 
              fill="url(#logoGold)" 
            />

            {/* Elegant 4-point Sparkle on the top-right of the bag */}
            <path 
              d="M 68 22 C 68 26, 68 26, 72 26 C 68 26, 68 26, 68 30 C 68 26, 68 26, 64 26 C 68 26, 68 26, 68 22 Z" 
              fill="url(#logoGold)" 
            />
          </g>
        </svg>
      </div>

      {/* Brand Typography Text */}
      {showText && (
        <div className="mt-3 flex flex-col items-center">
          
          {/* E-SHOPY */}
          <h1 className={`font-sans font-extrabold tracking-wider leading-none select-none ${current.textTitle} bg-gradient-to-r from-amber-200 via-amber-400 to-amber-600 bg-clip-text text-transparent`}>
            E-SHOPY
          </h1>
          
          {/* MARKETPLACE */}
          <div className="flex items-center gap-2 mt-1 w-full max-w-xs">
            <div className="h-[1px] bg-amber-500/30 flex-1"></div>
            <span className="text-[9px] sm:text-[10px] tracking-[0.2em] font-semibold text-slate-400 dark:text-slate-300 whitespace-nowrap uppercase">
              MARKETPLACE
            </span>
            <div className="h-[1px] bg-amber-500/30 flex-1"></div>
          </div>
          
          {/* Tagline */}
          {size === 'lg' && (
            <p className="text-[10px] text-amber-500/80 tracking-widest mt-2 uppercase flex items-center gap-1">
              <span>•</span> EVERYTHING YOU NEED, DELIVERED <span>•</span>
            </p>
          )}
        </div>
      )}
    </div>
  );
}
