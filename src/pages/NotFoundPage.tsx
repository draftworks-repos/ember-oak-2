import React from 'react';
import { Link } from 'react-router-dom';
import { AssetImage } from '../components/AssetImage';

export function NotFoundPage() {
  return (
    <div className="pt-32 pb-24 sm:pt-40 sm:pb-32 bg-[#FBF4E6]">
      <div className="mx-auto max-w-3xl px-6 sm:px-8 text-center">
        <div className="mx-auto h-40 w-40 overflow-hidden rounded-full shadow-[0_20px_44px_-16px_rgba(20,55,44,0.28)] mb-8">
          <AssetImage
            assetKey="hero_plate"
            alt="Ember & Oak dish"
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
          Error 404
        </p>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl text-[#14372C]">
          This table isn’t set yet
        </h1>
        <p className="mx-auto mt-4 max-w-md text-base leading-relaxed text-[#564D44]">
          The page you are looking for may have moved or does not exist. Head back to the dining
          room or explore our menu.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all"
          >
            Back to Home
          </Link>
          <Link
            to="/menu"
            className="inline-flex items-center justify-center rounded-full bg-[#F3DACB] px-7 py-3.5 text-sm font-semibold text-[#14372C] hover:bg-[#ebcbb7] active:scale-95 transition-all"
          >
            See the menu
          </Link>
        </div>
      </div>
    </div>
  );
}
