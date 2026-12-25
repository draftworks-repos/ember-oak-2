import React, { useEffect, useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { GALLERY_ITEMS, type GalleryCategory } from '../data/menu';
import { AssetImage } from '../components/AssetImage';
import { useOverlay } from '../context/OverlayContext';

const CATEGORIES: GalleryCategory[] = ['All', 'Food', 'Interior', 'People'];

export function GalleryPage() {
  const [category, setCategory] = useState<GalleryCategory>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { registerOverlay } = useOverlay();

  const items = useMemo(
    () =>
      category === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === category),
    [category]
  );

  const isLightboxOpen = activeIndex !== null && items[activeIndex] !== undefined;

  useEffect(() => {
    registerOverlay('gallery-lightbox', isLightboxOpen);
    return () => registerOverlay('gallery-lightbox', false);
  }, [isLightboxOpen, registerOverlay]);

  useEffect(() => {
    setActiveIndex(null);
  }, [category]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isLightboxOpen, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between mb-12 sm:mb-16">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
              Photographs
            </p>
            <h1 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl text-[#14372C] leading-[1.05] tracking-tight">
              Gallery
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#564D44]">
              Dishes off the ember, quiet corners of the dining room, and evenings shared around our
              tables. Tap any frame to view closer.
            </p>
          </div>

          {/* Filter pills */}
          <div role="tablist" aria-label="Gallery category" className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const selected = cat === category;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setCategory(cat)}
                  className={`rounded-full px-5 py-2.5 text-sm font-medium transition-all active:scale-95 ${
                    selected
                      ? 'bg-[#14372C] text-[#FBF4E6] shadow-sm'
                      : 'bg-[#F3DACB] text-[#14372C] hover:bg-[#e8cbb7]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Organic mixed-size layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 auto-rows-[260px]">
          {items.map((item, idx) => {
            const shapeClass =
              item.shape === 'arch'
                ? 'arch-frame'
                : item.shape === 'circle'
                  ? 'rounded-full aspect-square h-full w-auto mx-auto'
                  : 'rounded-[28px]';

            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Open ${item.title} in lightbox`}
                className={`group relative overflow-hidden bg-[#F3DACB]/50 text-left focus-visible:outline-offset-4 ${item.spanClass} ${
                  item.shape === 'circle'
                    ? 'flex items-center justify-center rounded-full bg-transparent'
                    : shapeClass
                }`}
              >
                <div className={`w-full h-full overflow-hidden ${shapeClass}`}>
                  <AssetImage
                    assetKey={item.assetKey}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>
                <div
                  className={`pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#14372C]/85 via-[#14372C]/40 to-transparent p-5 opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity duration-300 ${
                    item.shape === 'circle' ? 'rounded-b-full text-center pb-7' : ''
                  }`}
                >
                  <p className="text-[11px] uppercase tracking-[0.14em] text-[#EFAE45]">
                    {item.category}
                  </p>
                  <p className="font-display text-lg text-[#FBF4E6]">{item.title}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Lightbox */}
      {isLightboxOpen && activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#14372C]/92 p-4 sm:p-8 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <button
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label="Close lightbox"
            className="absolute top-5 right-5 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF4E6] text-[#14372C] hover:bg-[#EFAE45] active:scale-95 transition-all"
          >
            <X className="h-5 w-5" />
          </button>

          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev - 1 + items.length) % items.length
                  );
                }}
                aria-label="Previous photo"
                className="absolute left-3 sm:left-6 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF4E6]/90 text-[#14372C] hover:bg-[#EFAE45] active:scale-95 transition-all"
              >
                <ChevronLeft className="h-6 w-6" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveIndex((prev) =>
                    prev === null ? null : (prev + 1) % items.length
                  );
                }}
                aria-label="Next photo"
                className="absolute right-3 sm:right-6 z-20 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF4E6]/90 text-[#14372C] hover:bg-[#EFAE45] active:scale-95 transition-all"
              >
                <ChevronRight className="h-6 w-6" />
              </button>
            </>
          )}

          <figure
            className="relative max-w-4xl w-full flex flex-col items-center gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="w-full max-h-[72vh] overflow-hidden rounded-[28px] bg-[#1D4A3B] shadow-2xl flex items-center justify-center">
              <AssetImage
                assetKey={activeItem.assetKey}
                alt={activeItem.title}
                loading="eager"
                className="max-h-[72vh] w-full object-contain"
              />
            </div>
            <figcaption className="text-center text-[#FBF4E6]">
              <p className="text-xs uppercase tracking-[0.16em] text-[#EFAE45]">
                {activeItem.category} · {(activeIndex ?? 0) + 1} / {items.length}
              </p>
              <p className="font-display mt-1 text-2xl">{activeItem.title}</p>
              <p className="mt-1 text-sm text-[#FBF4E6]/80">{activeItem.caption}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </div>
  );
}
