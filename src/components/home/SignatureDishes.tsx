import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SIGNATURE_DISHES } from '../../data/menu';
import { RESTAURANT_CONFIG } from '../../data/config';
import { AssetImage } from '../AssetImage';
import { CurvedDivider } from '../CurvedDivider';
import { DietaryMark } from '../DietaryMark';
import { formatRupees } from '../../utils/menuFilter';
import { buildOrderMessage, buildWhatsAppUrl } from '../../utils/whatsapp';

export function SignatureDishes() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDish = SIGNATURE_DISHES[activeIndex] ?? SIGNATURE_DISHES[0];

  if (!activeDish) return null;

  const formattedPrice = formatRupees(activeDish.price, RESTAURANT_CONFIG.currency);
  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    buildOrderMessage(activeDish.name, formattedPrice)
  );

  return (
    <section aria-labelledby="signature-heading" className="relative bg-[#FBF4E6]">
      <CurvedDivider fill="#14372C" variant="arch" />
      <div className="bg-[#14372C] text-[#FBF4E6] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-12 lg:mb-16">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#EFAE45]">
                From the hearth &amp; tandoor
              </p>
              <h2
                id="signature-heading"
                className="font-display scroll-mt-28 mt-3 text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] tracking-tight text-[#FBF4E6]"
              >
                Signature dishes
              </h2>
            </div>
            <p className="max-w-xs text-sm leading-relaxed text-[#FBF4E6]/75">
              Hover or tap a dish name to see how it lands on the table.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16 items-center">
            {/* Dish names list in large display type */}
            <div
              role="tablist"
              aria-label="Signature dishes"
              className="lg:col-span-6 flex flex-col divide-y divide-[#FBF4E6]/15"
            >
              {SIGNATURE_DISHES.map((dish, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={dish.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onMouseEnter={() => setActiveIndex(index)}
                    onFocus={() => setActiveIndex(index)}
                    onClick={() => setActiveIndex(index)}
                    className={`group flex items-baseline justify-between gap-4 py-5 sm:py-6 text-left transition-all ${
                      isActive ? 'text-[#EFAE45]' : 'text-[#FBF4E6]/70 hover:text-[#FBF4E6]'
                    }`}
                  >
                    <span className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`text-xs tabular-nums transition-colors ${
                          isActive ? 'text-[#EFAE45]' : 'text-[#FBF4E6]/45'
                        }`}
                      >
                        0{index + 1}
                      </span>
                      <span
                        className={`font-display text-2xl sm:text-3xl lg:text-[2.2rem] leading-tight transition-transform duration-300 ${
                          isActive ? 'translate-x-1.5 font-medium' : 'group-hover:translate-x-1'
                        }`}
                      >
                        {dish.name}
                      </span>
                    </span>
                    <span className="text-sm sm:text-base font-medium tabular-nums shrink-0">
                      {formatRupees(dish.price, RESTAURANT_CONFIG.currency)}
                    </span>
                  </button>
                );
              })}

              <div className="pt-8">
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#EFAE45] hover:opacity-85 transition-opacity group"
                >
                  <span>Explore all 16 dishes</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Big circular photo + active dish details */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-end">
              <div className="relative w-full max-w-[440px]">
                <div className="relative aspect-square w-full overflow-hidden rounded-full shadow-[0_32px_70px_-24px_rgba(0,0,0,0.55)] ring-8 ring-[#FBF4E6]/10">
                  <AssetImage
                    key={activeDish.id}
                    assetKey={activeDish.assetKey}
                    alt={activeDish.name}
                    loading="eager"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>

                {/* Overlapping warm blush dish note */}
                <div className="relative -mt-12 sm:-mt-16 mx-2 sm:mx-4 rounded-[28px] bg-[#FBF4E6] p-6 sm:p-7 text-[#1E1A16] shadow-[0_24px_48px_-16px_rgba(0,0,0,0.35)]">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2 text-xs font-medium text-[#564D44]">
                        <DietaryMark type={activeDish.dietary} showLabel />
                        <span aria-hidden="true">·</span>
                        <span>{activeDish.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeDish.spice} spice</span>
                      </div>
                      <h3 className="font-display mt-2 text-2xl text-[#14372C] leading-snug">
                        {activeDish.name}
                      </h3>
                    </div>
                    <span className="font-display text-2xl text-[#B53D24] tabular-nums shrink-0">
                      {formattedPrice}
                    </span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#564D44]">
                    {activeDish.description}
                  </p>

                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-5 py-2.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.97] transition-all"
                    >
                      Order on WhatsApp
                    </a>
                    {activeDish.pairing && (
                      <span className="text-xs text-[#564D44]">
                        Pairs well with <strong className="font-medium text-[#14372C]">{activeDish.pairing}</strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CurvedDivider fill="#14372C" flip variant="soft" />
    </section>
  );
}
