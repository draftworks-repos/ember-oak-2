import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { DINING_SPACES, MENU_ITEMS, OCCASIONS } from '../../data/menu';
import { RESTAURANT_CONFIG } from '../../data/config';
import { AssetImage } from '../AssetImage';
import { DietaryMark } from '../DietaryMark';
import { formatRupees } from '../../utils/menuFilter';
import { buildWhatsAppUrl } from '../../utils/whatsapp';

export function OccasionPicker() {
  const [selectedId, setSelectedId] = useState(OCCASIONS[0].id);
  const occasion = OCCASIONS.find((o) => o.id === selectedId) ?? OCCASIONS[0];
  const suggestedDishes = occasion.suggestedDishIds
    .map((id) => MENU_ITEMS.find((d) => d.id === id))
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const bestSpace = DINING_SPACES.find((s) => s.id === occasion.bestSpaceId) ?? DINING_SPACES[0];
  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    occasion.whatsappPrompt
  );

  return (
    <section aria-labelledby="occasion-heading" className="py-20 sm:py-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
              Set the evening
            </p>
            <h2
              id="occasion-heading"
              className="font-display scroll-mt-28 mt-3 text-4xl sm:text-5xl text-[#14372C] leading-[1.08] tracking-tight"
            >
              Choose your occasion
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Occasions"
            className="flex flex-wrap items-center gap-2"
          >
            {OCCASIONS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(item.id)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium whitespace-nowrap transition-all active:scale-[0.97] ${
                    isSelected
                      ? 'bg-[#14372C] text-[#FBF4E6] shadow-[0_8px_20px_-8px_rgba(20,55,44,0.4)]'
                      : 'bg-[#F3DACB] text-[#14372C] hover:bg-[#ebcbb7]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Soft blush asymmetric editorial panel */}
        <div className="rounded-[32px] bg-[#F3DACB]/65 p-6 sm:p-10 lg:p-12">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12 items-center">
            <div className="lg:col-span-5">
              <div className="arch-frame overflow-hidden aspect-[4/5] w-full max-w-[420px] mx-auto shadow-[0_24px_50px_-20px_rgba(20,55,44,0.22)]">
                <AssetImage
                  key={occasion.assetKey}
                  assetKey={occasion.assetKey}
                  alt={occasion.label}
                  className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                />
              </div>
            </div>

            <div className="lg:col-span-7 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#B53D24]">
                {occasion.label} · Best in {bestSpace.name}
              </p>
              <h3 className="font-display mt-3 text-3xl sm:text-4xl text-[#14372C] leading-[1.15]">
                {occasion.headline}
              </h3>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#564D44]">
                {occasion.description}
              </p>

              {/* Suggested dishes */}
              <div className="mt-8">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-4">
                  Suggested table order
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                  {suggestedDishes.map((dish) => (
                    <Link
                      key={dish.id}
                      to={`/menu?q=${encodeURIComponent(dish.name)}`}
                      className="group flex items-start gap-3.5 rounded-2xl p-2.5 -ml-2.5 hover:bg-[#FBF4E6]/75 transition-colors"
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full shadow-sm">
                        <AssetImage
                          assetKey={dish.assetKey}
                          alt={dish.name}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-start gap-1.5">
                          <DietaryMark type={dish.dietary} className="mt-1 shrink-0" />
                          <span className="font-display text-base leading-snug text-[#14372C] group-hover:text-[#B53D24] transition-colors">
                            {dish.name}
                          </span>
                        </div>
                        <span className="mt-0.5 block text-xs text-[#564D44] tabular-nums">
                          {formatRupees(dish.price, RESTAURANT_CONFIG.currency)} · {dish.spice}
                        </span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#B53D24] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.97] transition-all shadow-[0_10px_24px_-8px_rgba(181,61,36,0.45)]"
                >
                  <FaWhatsapp className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  to={`/reserve?space=${encodeURIComponent(bestSpace.id)}&occasion=${encodeURIComponent(occasion.label)}`}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#14372C] hover:text-[#B53D24] transition-colors group"
                >
                  <span>Book {bestSpace.name}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
