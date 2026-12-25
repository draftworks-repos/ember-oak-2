import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { DINING_SPACES } from '../data/menu';
import { RESTAURANT_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';

export function SpacesPage() {
  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="max-w-2xl mb-16 sm:mb-24">
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
            Dining Spaces
          </p>
          <h1 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl text-[#14372C] leading-[1.05] tracking-tight">
            Choose the corner that fits your evening
          </h1>
          <p className="mt-4 text-base sm:text-lg leading-relaxed text-[#564D44]">
            From breezy courtyard tables to kitchen-side counter seats beside the glowing tandoor,
            every room at {RESTAURANT_CONFIG.name} carries its own light and rhythm.
          </p>
        </div>

        <div className="space-y-24 sm:space-y-32">
          {DINING_SPACES.map((space, index) => {
            const reversed = index % 2 === 1;
            const enquiryUrl = buildWhatsAppUrl(
              RESTAURANT_CONFIG.whatsappNumber,
              `Hi Ember & Oak! I would like to enquire about booking ${space.name}.`
            );

            return (
              <Reveal key={space.id}>
                <article className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16 items-center">
                  <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                    <div className="arch-frame overflow-hidden aspect-[4/5] w-full max-w-[460px] mx-auto shadow-[0_28px_60px_-24px_rgba(20,55,44,0.24)]">
                      <AssetImage
                        assetKey={space.assetKey}
                        alt={space.name}
                        className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className={`lg:col-span-6 space-y-5 ${reversed ? 'lg:order-1' : ''}`}>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B53D24]">
                      0{index + 1} · {space.subtitle}
                    </p>
                    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#14372C] leading-[1.1]">
                      {space.name}
                    </h2>
                    <p className="text-sm font-medium text-[#14372C]/75">
                      Capacity: {space.capacity}
                    </p>
                    <p className="max-w-lg text-base leading-relaxed text-[#564D44]">
                      {space.description}
                    </p>

                    <div className="pt-2">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2">
                        Well suited for
                      </p>
                      <p className="text-sm text-[#564D44]">
                        {space.bestFor.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-4 pt-4">
                      <Link
                        to={`/reserve?space=${encodeURIComponent(space.id)}`}
                        className="inline-flex items-center gap-2 rounded-full bg-[#B53D24] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all group"
                      >
                        <span>Book this space</span>
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </Link>
                      <a
                        href={enquiryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F3DACB] px-6 py-3.5 text-sm font-semibold text-[#14372C] hover:bg-[#ebcbb7] active:scale-95 transition-all"
                      >
                        <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                        <span>Ask on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </div>
  );
}
