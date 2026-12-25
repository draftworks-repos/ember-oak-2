import React from 'react';
import type { DietaryType } from '../data/menu';

interface DietaryMarkProps {
  type: DietaryType;
  showLabel?: boolean;
  className?: string;
}

export function DietaryMark({ type, showLabel = false, className = '' }: DietaryMarkProps) {
  const isVeg = type === 'veg';
  return (
    <span className={`inline-flex items-center gap-1.5 ${className}`}>
      <span
        aria-hidden="true"
        className={`inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] border-2 ${
          isVeg ? 'border-[#1E6B45]' : 'border-[#B53D24]'
        }`}
      >
        {isVeg ? (
          <span className="h-2 w-2 rounded-full bg-[#1E6B45]" />
        ) : (
          <span className="h-0 w-0 border-l-[4px] border-r-[4px] border-b-[7px] border-l-transparent border-r-transparent border-b-[#B53D24]" />
        )}
      </span>
      {showLabel ? (
        <span className={`text-xs font-medium ${isVeg ? 'text-[#1E6B45]' : 'text-[#B53D24]'}`}>
          {isVeg ? 'Veg' : 'Non-Veg'}
        </span>
      ) : (
        <span className="sr-only">{isVeg ? 'Vegetarian' : 'Non-vegetarian'}</span>
      )}
    </span>
  );
}
