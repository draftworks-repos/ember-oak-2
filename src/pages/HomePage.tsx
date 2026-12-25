import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { DINING_SPACES, SAMPLE_GUEST_QUOTES } from '../data/menu';
import { RESTAURANT_CONFIG } from '../data/config';
import { getOpenStatus } from '../utils/hours';
import { AssetImage } from '../components/AssetImage';
import { Reveal } from '../components/Reveal';
import { SignatureDishes } from '../components/home/SignatureDishes';
import { OccasionPicker } from '../components/home/OccasionPicker';
import { QuickReserveStrip } from '../components/home/QuickReserveStrip';

export function HomePage() {
  const [quoteIndex, setQuoteIndex] = useState(0);

  const openStatus = useMemo(
    () =>
      getOpenStatus(
        new Date(),
        RESTAURANT_CONFIG.hours.openHour,
        RESTAURANT_CONFIG.hours.closeHour
      ),
    []
  );

  const activeQuote = SAMPLE_GUEST_QUOTES[quoteIndex] ?? SAMPLE_GUEST_QUOTES[0];

  const handlePrevQuote = () => {
    setQuoteIndex((prev) => (prev - 1 + SAMPLE_GUEST_QUOTES.length) % SAMPLE_GUEST_QUOTES.length);
  };

  const handleNextQuote = () => {
    setQuoteIndex((prev) => (prev + 1) % SAMPLE_GUEST_QUOTES.length);
  };

  return (
    <div className="bg-[#FBF4E6]">
      {/* 2. HERO */}
      <section className="relative pt-28 pb-20 sm:pt-36 sm:pb-28 lg:pt-40 lg:pb-32 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-10 items-center">
            {/* Left column: Headline, open status, actions */}
            <div className="lg:col-span-6 space-y-7">
              <div className="inline-flex items-center gap-2 text-sm font-medium text-[#14372C]">
                <Clock className="h-4 w-4 text-[#B53D24]" aria-hidden="true" />
                <span>{openStatus.label}</span>
                <span aria-hidden="true" className="text-[#564D44]">·</span>
                <span className="text-[#564D44]">{openStatus.detail}</span>
              </div>

              <h1 className="font-display text-5xl sm:text-6xl lg:text-[4.4rem] font-normal leading-[1.03] tracking-tight text-[#14372C] text-balance">
                Slow spice, warm oak embers, and generous tables.
              </h1>

              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#564D44]">
                An Indian and wood-fired grill kitchen serving blistered skewers, heirloom curries,
                and unhurried evenings in the heart of the city.
              </p>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
                <Link
                  to="/reserve"
                  className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.97] transition-all shadow-[0_12px_28px_-10px_rgba(181,61,36,0.5)] whitespace-nowrap"
                >
                  Reserve a table
                </Link>
                <Link
                  to="/menu"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3DACB] px-6 sm:px-8 py-3.5 sm:py-4 text-sm font-semibold text-[#14372C] hover:bg-[#ebcbb7] active:scale-[0.97] transition-all whitespace-nowrap group"
                >
                  <span>See the menu</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            {/* Right column: Tall arched hero_arch + overlapping circular hero_plate */}
            <div className="lg:col-span-6 relative pb-10 sm:pb-12">
              <div className="relative ml-auto w-full max-w-[460px] mx-auto lg:mr-0">
                <div className="arch-frame overflow-hidden aspect-[4/5] w-full shadow-[0_32px_70px_-24px_rgba(20,55,44,0.28)]">
                  <AssetImage
                    assetKey="hero_arch"
                    alt="Warm sunlit interior of Ember & Oak dining room"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Overlapping round plate */}
                <div className="absolute -bottom-8 -left-4 sm:-bottom-10 sm:-left-14 w-36 h-36 sm:w-48 sm:h-48 lg:w-52 lg:h-52 overflow-hidden rounded-full ring-8 ring-[#FBF4E6] shadow-[0_24px_48px_-16px_rgba(20,55,44,0.35)]">
                  <AssetImage
                    assetKey="hero_plate"
                    alt="Signature plated dish fresh from the Ember & Oak hearth"
                    loading="eager"
                    objectPosition="56% 32%"
                    className="h-full w-full object-cover scale-[1.55] transition-transform duration-500 hover:scale-[1.62]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. STORY */}
      <section aria-labelledby="story-heading" className="py-20 sm:py-28 bg-[#FBF4E6]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-center">
            {/* Overlapping arched chef & service photos */}
            <Reveal className="lg:col-span-6 relative pb-16 sm:pb-20">
              <div className="relative w-full max-w-[480px] mx-auto lg:mx-0">
                <div className="arch-frame overflow-hidden aspect-[3/4] w-[72%] shadow-[0_24px_56px_-22px_rgba(20,55,44,0.24)]">
                  <AssetImage
                    assetKey="story_chef"
                    alt="Chef tending live fire at Ember & Oak"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="arch-frame-soft absolute -bottom-10 right-0 sm:right-2 w-[54%] aspect-[3/4] overflow-hidden ring-8 ring-[#FBF4E6] shadow-[0_24px_52px_-18px_rgba(20,55,44,0.28)]">
                  <AssetImage
                    assetKey="story_service"
                    alt="Warm table service at Ember & Oak"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </Reveal>

            {/* Editorial story copy */}
            <Reveal delayMs={100} className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Our Story
              </p>
              <h2
                id="story-heading"
                className="font-display text-4xl sm:text-5xl text-[#14372C] leading-[1.1] tracking-tight text-balance"
              >
                Built around an open hearth, patient cooking, and warm hospitality.
              </h2>
              <p className="max-w-lg text-base leading-relaxed text-[#564D44]">
                At {RESTAURANT_CONFIG.name}, whole spices are toasted each morning, marinades rest
                overnight, and meats and paneer finish over glowing oak embers right before they
                reach your table.
              </p>
              <p className="max-w-lg text-base leading-relaxed text-[#564D44]">
                Whether you arrive for a quiet Tuesday dal or a long Sunday celebration with family,
                we aim for the same calm feeling: unhurried service, bright flavours, and room to
                linger.
              </p>
              <div className="pt-2">
                <Link
                  to="/story"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#14372C] underline decoration-[#B53D24] decoration-2 underline-offset-8 hover:text-[#B53D24] transition-colors group"
                >
                  <span>Read our full story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. SIGNATURE DISHES (deep pine green highlight) */}
      <SignatureDishes />

      {/* 5. OCCASION PICKER */}
      <OccasionPicker />

      {/* 6. SPACES — 4 staggered arched photos (swipe row on mobile) */}
      <section aria-labelledby="spaces-heading" className="py-20 sm:py-28 bg-[#FBF4E6] overflow-x-clip">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <Reveal className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between mb-12 lg:mb-16">
            <div className="max-w-xl">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Dining Spaces
              </p>
              <h2
                id="spaces-heading"
                className="font-display mt-3 text-4xl sm:text-5xl text-[#14372C] leading-[1.08] tracking-tight"
              >
                Four rooms, each with its own pace
              </h2>
            </div>
            <Link
              to="/spaces"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#14372C] hover:text-[#B53D24] transition-colors whitespace-nowrap group"
            >
              <span>Explore all spaces</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="flex gap-6 overflow-x-auto pb-4 -mx-6 px-6 snap-x snap-mandatory no-scrollbar lg:mx-0 lg:px-0 lg:overflow-visible lg:grid lg:grid-cols-4 lg:gap-7">
            {DINING_SPACES.map((space, index) => (
              <Reveal
                key={space.id}
                delayMs={index * 70}
                className={`w-[78vw] max-w-[300px] shrink-0 snap-start lg:w-auto lg:max-w-none flex flex-col ${space.staggerClass}`}
              >
                <div className="arch-frame overflow-hidden aspect-[3/4] w-full shadow-[0_20px_44px_-20px_rgba(20,55,44,0.22)]">
                  <AssetImage
                    assetKey={space.assetKey}
                    alt={space.name}
                    className="h-full w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
                  />
                </div>
                <div className="pt-5 flex flex-col flex-1">
                  <p className="text-xs font-medium text-[#564D44]">{space.subtitle}</p>
                  <h3 className="font-display mt-1 text-2xl text-[#14372C]">{space.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#564D44] line-clamp-2">
                    {space.description}
                  </p>
                  <div className="mt-4 pt-1">
                    <Link
                      to={`/reserve?space=${encodeURIComponent(space.id)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#B53D24] hover:text-[#96301B] transition-colors group"
                    >
                      <span>Book this space</span>
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. GUEST WORDS — one large quote at a time with arrows */}
      <section aria-labelledby="quotes-heading" className="py-20 sm:py-28 bg-[#F3DACB]/50">
        <div className="mx-auto max-w-4xl px-6 sm:px-8 text-center">
          <p
            id="quotes-heading"
            className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]"
          >
            Guest words · Sample quotes to replace
          </p>

          <blockquote className="mt-8">
            <p className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-normal italic leading-[1.28] text-[#14372C] text-balance">
              “{activeQuote.quote}”
            </p>
            <footer className="mt-8 flex flex-col items-center gap-1">
              <cite className="not-italic text-base font-semibold text-[#14372C]">
                {activeQuote.author}
              </cite>
              <span className="text-xs text-[#564D44]">{activeQuote.context}</span>
            </footer>
          </blockquote>

          <div className="mt-10 flex items-center justify-center gap-4">
            <button
              type="button"
              onClick={handlePrevQuote}
              aria-label="Previous guest quote"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF4E6] text-[#14372C] shadow-sm hover:bg-[#14372C] hover:text-[#FBF4E6] active:scale-95 transition-all"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-[#564D44] tabular-nums min-w-[3.5rem]">
              {quoteIndex + 1} / {SAMPLE_GUEST_QUOTES.length}
            </span>
            <button
              type="button"
              onClick={handleNextQuote}
              aria-label="Next guest quote"
              className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#FBF4E6] text-[#14372C] shadow-sm hover:bg-[#14372C] hover:text-[#FBF4E6] active:scale-95 transition-all"
            >
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </section>

      {/* 8. QUICK RESERVATION STRIP */}
      <QuickReserveStrip />
    </div>
  );
}
