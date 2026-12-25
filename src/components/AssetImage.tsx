import React, { useState, useEffect } from 'react';
import { ASSETS, type AssetKey } from '../data/assets';

interface AssetImageProps {
  assetKey: AssetKey;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  objectPosition?: string;
}

/**
 * Renders an image from the curated ASSETS registry.
 * On missing URL or load error, displays a soft blush placeholder showing the asset name.
 */
export function AssetImage({
  assetKey,
  alt,
  className = 'w-full h-full object-cover',
  loading = 'lazy',
  objectPosition,
}: AssetImageProps) {
  const src = ASSETS[assetKey];
  const [failed, setFailed] = useState(!src);

  useEffect(() => {
    setFailed(!src);
  }, [src, assetKey]);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={`${alt} (${assetKey} placeholder)`}
        className={`flex flex-col items-center justify-center bg-[#F3DACB] text-[#14372C] p-6 text-center select-none ${className}`}
      >
        <span className="font-display text-lg tracking-tight">{alt}</span>
        <span className="mt-1 text-xs font-medium text-[#564D44]">{assetKey}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      style={objectPosition ? { objectPosition } : undefined}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
