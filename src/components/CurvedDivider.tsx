import React from 'react';

interface CurvedDividerProps {
  fill: string;
  className?: string;
  flip?: boolean;
  variant?: 'soft' | 'arch' | 'wave';
}

export function CurvedDivider({
  fill,
  className = '',
  flip = false,
  variant = 'soft',
}: CurvedDividerProps) {
  const paths = {
    soft: 'M0,48 C360,96 1080,0 1440,48 L1440,96 L0,96 Z',
    arch: 'M0,96 Q720,-24 1440,96 L1440,96 L0,96 Z',
    wave: 'M0,64 C420,112 960,8 1440,56 L1440,96 L0,96 Z',
  };

  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden leading-none pointer-events-none select-none ${flip ? 'rotate-180' : ''} ${className}`}
    >
      <svg
        viewBox="0 0 1440 96"
        preserveAspectRatio="none"
        className="block w-full h-10 sm:h-14 lg:h-16"
      >
        <path d={paths[variant]} fill={fill} />
      </svg>
    </div>
  );
}
