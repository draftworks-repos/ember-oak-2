import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { ChevronDown, Search, SlidersHorizontal, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import {
  DISH_CATEGORIES,
  MENU_ITEMS,
  SPICE_LEVELS,
  type DishCategory,
  type SpiceLevel,
} from '../data/menu';
import { RESTAURANT_CONFIG } from '../data/config';
import {
  DEFAULT_MENU_FILTERS,
  countActiveFilters,
  filterAndSortDishes,
  formatRupees,
  type DietaryFilter,
  type MenuFilterState,
  type PriceBand,
  type SortOption,
} from '../utils/menuFilter';
import { buildOrderMessage, buildWhatsAppUrl } from '../utils/whatsapp';
import { AssetImage } from '../components/AssetImage';
import { DietaryMark } from '../components/DietaryMark';
import { useOverlay } from '../context/OverlayContext';

function toggleValue<T>(list: T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}

export function MenuPage() {
  const [searchParams] = useSearchParams();
  const initialQuery = searchParams.get('q') ?? '';
  const [filters, setFilters] = useState<MenuFilterState>({
    ...DEFAULT_MENU_FILTERS,
    search: initialQuery,
  });
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { registerOverlay } = useOverlay();

  useEffect(() => {
    registerOverlay('menu-filter-drawer', drawerOpen);
    return () => registerOverlay('menu-filter-drawer', false);
  }, [drawerOpen, registerOverlay]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [drawerOpen]);

  const filteredDishes = useMemo(
    () => filterAndSortDishes(MENU_ITEMS, filters),
    [filters]
  );

  const activeCount = useMemo(() => countActiveFilters(filters), [filters]);

  const clearAll = () => setFilters(DEFAULT_MENU_FILTERS);

  const renderFilterControls = (compactIdPrefix: string) => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <label
          htmlFor={`${compactIdPrefix}-search`}
          className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2"
        >
          Search dishes
        </label>
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
            aria-hidden="true"
          />
          <input
            id={`${compactIdPrefix}-search`}
            type="search"
            value={filters.search}
            onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
            placeholder="Paneer, biryani, grill..."
            className="w-full rounded-full bg-[#FBF4E6] pl-11 pr-4 py-3 text-sm text-[#1E1A16] placeholder:text-[#564D44]/70 shadow-xs"
          />
        </div>
      </div>

      {/* Categories (multi-select) */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2.5">
          Category (select any)
        </span>
        <div className="flex flex-wrap gap-2">
          {DISH_CATEGORIES.map((category: DishCategory) => {
            const selected = filters.categories.includes(category);
            return (
              <button
                key={category}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    categories: toggleValue(prev.categories, category),
                  }))
                }
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all active:scale-95 ${
                  selected
                    ? 'bg-[#14372C] text-[#FBF4E6]'
                    : 'bg-[#FBF4E6] text-[#14372C] hover:bg-[#e9d9c8]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {/* Spice (multi-select) */}
      <div>
        <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2.5">
          Spice level (select any)
        </span>
        <div className="flex flex-wrap gap-2">
          {SPICE_LEVELS.map((spice: SpiceLevel) => {
            const selected = filters.spices.includes(spice);
            return (
              <button
                key={spice}
                type="button"
                aria-pressed={selected}
                onClick={() =>
                  setFilters((prev) => ({
                    ...prev,
                    spices: toggleValue(prev.spices, spice),
                  }))
                }
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all active:scale-95 ${
                  selected
                    ? 'bg-[#B53D24] text-[#FBF4E6]'
                    : 'bg-[#FBF4E6] text-[#14372C] hover:bg-[#e9d9c8]'
                }`}
              >
                {spice}
              </button>
            );
          })}
        </div>
      </div>

      {/* Dietary, Price, Sort */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div>
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2">
            Dietary
          </span>
          <div className="flex rounded-full bg-[#FBF4E6] p-1">
            {([
              { value: 'all', label: 'All' },
              { value: 'veg', label: 'Veg' },
              { value: 'non-veg', label: 'Non-Veg' },
            ] as { value: DietaryFilter; label: string }[]).map((opt) => (
              <button
                key={opt.value}
                type="button"
                aria-pressed={filters.dietary === opt.value}
                onClick={() => setFilters((prev) => ({ ...prev, dietary: opt.value }))}
                className={`flex-1 rounded-full py-2 px-3 text-xs font-semibold whitespace-nowrap transition-all ${
                  filters.dietary === opt.value
                    ? 'bg-[#14372C] text-[#FBF4E6]'
                    : 'text-[#564D44] hover:text-[#14372C]'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <label className="block">
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2">
            Price range
          </span>
          <div className="relative">
            <select
              value={filters.priceBand}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, priceBand: e.target.value as PriceBand }))
              }
              className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-2.5 text-sm font-medium text-[#1E1A16] shadow-xs"
            >
              <option value="all">All prices</option>
              <option value="under-400">Under {RESTAURANT_CONFIG.currency}400</option>
              <option value="400-600">{RESTAURANT_CONFIG.currency}400 – {RESTAURANT_CONFIG.currency}600</option>
              <option value="over-600">Above {RESTAURANT_CONFIG.currency}600</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
              aria-hidden="true"
            />
          </div>
        </label>

        <label className="block">
          <span className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#14372C] mb-2">
            Sort by
          </span>
          <div className="relative">
            <select
              value={filters.sort}
              onChange={(e) =>
                setFilters((prev) => ({ ...prev, sort: e.target.value as SortOption }))
              }
              className="w-full appearance-none rounded-full bg-[#FBF4E6] pl-5 pr-10 py-2.5 text-sm font-medium text-[#1E1A16] shadow-xs"
            >
              <option value="featured">Signature first</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#564D44]"
              aria-hidden="true"
            />
          </div>
        </label>
      </div>
    </div>
  );

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Editorial header */}
        <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between mb-10 sm:mb-12">
          <div className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
              Our Kitchen
            </p>
            <h1 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl text-[#14372C] leading-[1.05] tracking-tight">
              The Menu
            </h1>
            <p className="mt-4 text-base leading-relaxed text-[#564D44]">
              All prices are in {RESTAURANT_CONFIG.currency} (inclusive of placeholders — update in
              menu data before launch). Order directly on WhatsApp for takeaway or quick prep.
            </p>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-4">
            <span className="text-sm font-medium text-[#564D44] tabular-nums">
              Showing {filteredDishes.length} of {MENU_ITEMS.length} dishes
            </span>

            {/* Mobile/tablet ONLY single Filters button with count badge */}
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-expanded={drawerOpen}
              aria-controls="menu-filter-drawer"
              className="lg:hidden inline-flex items-center gap-2.5 rounded-full bg-[#14372C] px-5 py-3 text-sm font-semibold text-[#FBF4E6] shadow-md hover:bg-[#1D4A3B] active:scale-95 transition-all whitespace-nowrap"
            >
              <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
              <span>Filters</span>
              {activeCount > 0 && (
                <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-[#EFAE45] px-1.5 text-xs font-bold text-[#14372C] tabular-nums">
                  {activeCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Desktop filter controls (visible at >= 1024px) */}
        <section
          aria-label="Menu filters"
          className="hidden lg:block rounded-[32px] bg-[#F3DACB]/60 p-8 mb-14"
        >
          <div className="flex items-center justify-between mb-5">
            <p className="text-sm font-medium text-[#14372C]">
              Refine by category, spice, dietary preference, or price
            </p>
            {activeCount > 0 && (
              <button
                type="button"
                onClick={clearAll}
                className="text-sm font-semibold text-[#B53D24] underline underline-offset-4 hover:opacity-80 transition-opacity"
              >
                Clear all ({activeCount})
              </button>
            )}
          </div>
          {renderFilterControls('desktop')}
        </section>

        {/* Flowing two-column dish list (one column on mobile) */}
        {filteredDishes.length === 0 ? (
          <div className="rounded-[32px] bg-[#F3DACB]/50 py-20 px-6 text-center">
            <p className="font-display text-3xl text-[#14372C]">No dishes match those filters</p>
            <p className="mt-3 text-sm text-[#564D44]">
              Try clearing a category, spice level, or search term to explore the full menu.
            </p>
            <button
              type="button"
              onClick={clearAll}
              className="mt-6 inline-flex items-center justify-center rounded-full bg-[#B53D24] px-7 py-3 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-y-12 md:grid-cols-2 md:gap-x-12 lg:gap-x-16 md:gap-y-14">
            {filteredDishes.map((dish) => {
              const priceLabel = formatRupees(dish.price, RESTAURANT_CONFIG.currency);
              const whatsappUrl = buildWhatsAppUrl(
                RESTAURANT_CONFIG.whatsappNumber,
                buildOrderMessage(dish.name, priceLabel)
              );

              return (
                <article
                  key={dish.id}
                  className="group flex flex-col sm:flex-row gap-5 sm:gap-6 items-start pb-10 border-b border-[#14372C]/10"
                >
                  <div className="relative h-28 w-28 sm:h-32 sm:w-32 shrink-0 overflow-hidden rounded-full shadow-[0_14px_30px_-12px_rgba(20,55,44,0.22)]">
                    <AssetImage
                      assetKey={dish.assetKey}
                      alt={dish.name}
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-4">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#564D44]">
                          <DietaryMark type={dish.dietary} />
                          <span>{dish.category}</span>
                          <span aria-hidden="true">·</span>
                          <span>{dish.spice}</span>
                        </div>
                        <h2 className="font-display mt-1.5 text-2xl text-[#14372C] leading-snug">
                          {dish.name}
                        </h2>
                      </div>
                      <span className="font-display text-xl text-[#B53D24] tabular-nums shrink-0 mt-5">
                        {priceLabel}
                      </span>
                    </div>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#564D44]">
                      {dish.description}
                    </p>

                    <div className="mt-4">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#F3DACB] px-4 py-2 text-xs font-semibold text-[#14372C] hover:bg-[#B53D24] hover:text-[#FBF4E6] active:scale-95 transition-all"
                      >
                        <FaWhatsapp className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Order on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Bottom filter drawer for < 1024px */}
      {drawerOpen && (
        <div
          id="menu-filter-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Filter menu"
          className="fixed inset-0 z-50 lg:hidden flex flex-col justify-end"
        >
          <div
            className="absolute inset-0 bg-[#14372C]/50 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />

          <div className="relative z-10 max-h-[86vh] flex flex-col rounded-t-[32px] bg-[#F3DACB] shadow-2xl">
            {/* Drawer handle & header */}
            <div className="flex items-center justify-between px-6 pt-5 pb-4 border-b border-[#14372C]/10">
              <div>
                <h2 className="font-display text-2xl text-[#14372C]">Filter menu</h2>
                <p className="text-xs text-[#564D44] tabular-nums">
                  {filteredDishes.length} matching {filteredDishes.length === 1 ? 'dish' : 'dishes'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close filters"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FBF4E6] text-[#14372C] hover:bg-[#ebd9c9] active:scale-95 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto px-6 py-6">
              {renderFilterControls('drawer')}
            </div>

            {/* Sticky bottom actions */}
            <div className="flex items-center gap-3 px-6 py-4 border-t border-[#14372C]/10 bg-[#F3DACB]">
              <button
                type="button"
                onClick={clearAll}
                className="flex-1 rounded-full bg-[#FBF4E6] px-5 py-3.5 text-sm font-semibold text-[#14372C] hover:bg-[#ebd9c9] active:scale-95 transition-all"
              >
                Clear all
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                className="flex-[1.5] rounded-full bg-[#B53D24] px-6 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all"
              >
                Show results ({filteredDishes.length})
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
