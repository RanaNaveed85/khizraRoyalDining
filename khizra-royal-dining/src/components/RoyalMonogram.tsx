import React from 'react';
import { motion } from 'motion/react';

interface MonogramProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export default function RoyalMonogram({ className = '', size = 'md' }: MonogramProps) {
  // Determine pixel sizes based on prop
  const sizeMap = {
    sm: { width: 34, height: 34, fontClass: 'text-[9px]' },
    md: { width: 44, height: 44, fontClass: 'text-[12px]' },
    lg: { width: 72, height: 72, fontClass: 'text-[18px]' },
    xl: { width: 110, height: 110, fontClass: 'text-[28px]' }
  };

  const config = sizeMap[size];

  return (
    <motion.div
      className={`relative inline-flex items-center justify-center select-none ${className}`}
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      id={`royal-monogram-${size}`}
    >
      <svg
        width={config.width}
        height={config.height}
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-[0_2px_8px_rgba(245,158,11,0.2)]"
      >
        {/* Definitions for gorgeous gradients */}
        <defs>
          <radialGradient id="emeraldBg" cx="50%" cy="50%" r="50%" fx="50%" fy="50%">
            <stop offset="0%" stopColor="#064e3b" />
            <stop offset="70%" stopColor="#022c22" />
            <stop offset="100%" stopColor="#011c15" />
          </radialGradient>
          <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#fef08a" /> {/* yellow-200 */}
            <stop offset="35%" stopColor="#f59e0b" /> {/* amber-500 */}
            <stop offset="65%" stopColor="#b45309" /> {/* amber-700 */}
            <stop offset="100%" stopColor="#fbbf24" /> {/* amber-400 */}
          </linearGradient>
          <filter id="royalGlow" x="-10%" y="-10%" width="120%" height="120%">
            <dropShadow dx="0" dy="2" stdDeviation="2" floodColor="#f59e0b" floodOpacity="0.4" />
          </filter>
        </defs>

        {/* Outer 8-Point Octagram (Mughal-style geometric architecture) */}
        <path
          d="M 50 2 L 64 16 L 84 16 L 84 36 L 98 50 L 84 64 L 84 84 L 64 84 L 50 98 L 36 84 L 16 84 L 16 64 L 2 50 L 16 36 L 16 16 L 36 16 Z"
          stroke="url(#goldGradient)"
          strokeWidth="2.5"
          fill="url(#emeraldBg)"
          className="transition-colors duration-350"
        />

        {/* Inner concentric ornamental golden ring */}
        <circle
          cx="50"
          cy="50"
          r="36"
          stroke="url(#goldGradient)"
          strokeWidth="1.5"
          strokeDasharray="3, 2"
        />

        {/* Fine-line outer golden ring */}
        <circle
          cx="50"
          cy="50"
          r="33"
          stroke="url(#goldGradient)"
          strokeWidth="0.75"
        />

        {/* Laurels / Royal Leaves flanking */}
        <path
          d="M 23 50 C 24 40, 31 32, 40 30 M 77 50 C 76 40, 69 32, 60 30"
          stroke="url(#goldGradient)"
          strokeWidth="0.75"
          opacity="0.6"
        />

        {/* Bottom heritage star descriptor */}
        <polygon
          points="50,71 52,75 56,75 53,77 54,81 50,79 46,81 47,77 44,75 48,75"
          fill="url(#goldGradient)"
        />

        {/* Elegant "KRD" Calligraphic Initials Monogram */}
        <text
          x="50.5"
          y="54"
          textAnchor="middle"
          dominantBaseline="middle"
          fill="url(#goldGradient)"
          className="font-serif font-black tracking-tight"
          style={{
            fontSize: config.fontClass.includes('28px') ? '25px' : config.fontClass.includes('18px') ? '23px' : '22px',
            fontWeight: 900,
            letterSpacing: '-0.05em'
          }}
        >
          KRD
        </text>

        {/* Small upper crown elements */}
        <path
          d="M 44 24 L 46 28 L 50 25 L 54 28 L 56 24 L 52 22 L 48 22 Z"
          fill="url(#goldGradient)"
        />
      </svg>
    </motion.div>
  );
}
