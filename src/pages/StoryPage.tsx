import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { RESTAURANT_CONFIG } from '../data/config';
import { AssetImage } from '../components/AssetImage';
import { CurvedDivider } from '../components/CurvedDivider';
import { Reveal } from '../components/Reveal';

export function StoryPage() {
  return (
    <div className="pt-28 sm:pt-36 bg-[#FBF4E6]">
      {/* Opening */}
      <section className="pb-20 sm:pb-28">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Our Story
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl text-[#14372C] leading-[1.06] tracking-tight text-balance">
                A quiet room warmed by live fire and unhurried cooking.
              </h1>
              <p className="max-w-lg text-base sm:text-lg leading-relaxed text-[#564D44]">
                {RESTAURANT_CONFIG.name} brings together classic Indian kitchen rhythms and the
                gentle smokiness of an oak-fired grill. Every dish starts with whole spices roasted
                fresh and ends warm at the center of the table.
              </p>
              <p className="max-w-lg text-sm leading-relaxed text-[#564D44]">
                Replace these details with your founding story: opened in{' '}
                <strong className="text-[#14372C]">{RESTAURANT_CONFIG.placeholders.foundedYear}</strong>{' '}
                and led in the kitchen by{' '}
                <strong className="text-[#14372C]">{RESTAURANT_CONFIG.placeholders.chefName}</strong>.
              </p>
            </div>

            <div className="lg:col-span-6 relative pb-14 sm:pb-20">
              <div className="relative w-full max-w-[480px] mx-auto lg:ml-auto">
                <div className="arch-frame overflow-hidden aspect-[3/4] w-[72%] shadow-[0_28px_60px_-24px_rgba(20,55,44,0.24)]">
                  <AssetImage
                    assetKey="story_chef"
                    alt="Head chef at the Ember & Oak grill"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="arch-frame-soft absolute -bottom-10 right-0 w-[55%] aspect-[3/4] overflow-hidden ring-8 ring-[#FBF4E6] shadow-[0_24px_50px_-20px_rgba(20,55,44,0.26)]">
                  <AssetImage
                    assetKey="story_service"
                    alt="Hospitality at Ember & Oak"
                    loading="eager"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Deep green philosophy section */}
      <section className="bg-[#FBF4E6]">
        <CurvedDivider fill="#14372C" variant="soft" />
        <div className="bg-[#14372C] text-[#FBF4E6] py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-6 sm:px-8">
            <div className="max-w-2xl mb-14">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#EFAE45]">
                How we cook
              </p>
              <h2 className="font-display mt-3 text-3xl sm:text-5xl leading-[1.12]">
                Three quiet habits behind every plate
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
              {[
                {
                  num: '01',
                  title: 'Live oak & coal',
                  body: 'We rely on real wood embers and the clay tandoor for blistering heat, delicate smoke, and unmistakable aroma.',
                },
                {
                  num: '02',
                  title: 'Whole spices daily',
                  body: 'Cumin, cardamom, kasuri methi, and Kashmiri chillies are warmed gently and ground in small batches every morning.',
                },
                {
                  num: '03',
                  title: 'Table-first hospitality',
                  body: 'Courses arrive to share, never rushed, in a room built with soft light, natural wood, and space to breathe.',
                },
              ].map((pillar) => (
                <Reveal key={pillar.num} className="space-y-3 border-t border-[#FBF4E6]/15 pt-6">
                  <span className="text-xs font-semibold tracking-[0.14em] text-[#EFAE45] tabular-nums">
                    {pillar.num}
                  </span>
                  <h3 className="font-display text-2xl text-[#FBF4E6]">{pillar.title}</h3>
                  <p className="text-sm leading-relaxed text-[#FBF4E6]/80">{pillar.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
        <CurvedDivider fill="#14372C" flip variant="wave" />
      </section>

      {/* Editorial notes & placeholders section */}
      <section className="py-20 sm:py-28 bg-[#FBF4E6]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-center">
            <div className="lg:col-span-5">
              <div className="arch-frame overflow-hidden aspect-[4/5] w-full max-w-[400px] mx-auto shadow-[0_24px_54px_-22px_rgba(20,55,44,0.22)]">
                <AssetImage
                  assetKey="space_counter"
                  alt="Seats beside the live grill counter"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Notes to customize
              </p>
              <h2 className="font-display text-3xl sm:text-4xl text-[#14372C] leading-[1.15]">
                Your team, milestones, and press go here
              </h2>
              <p className="text-base leading-relaxed text-[#564D44]">
                No awards, ratings, or years of experience have been invented on this page. When
                ready, add your own kitchen team bios, supplier notes, or local features below.
              </p>

              <dl className="divide-y divide-[#14372C]/12 pt-2">
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-sm font-semibold text-[#14372C]">Founded</dt>
                  <dd className="text-sm text-[#564D44]">{RESTAURANT_CONFIG.placeholders.foundedYear}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-sm font-semibold text-[#14372C]">Head Chef</dt>
                  <dd className="text-sm text-[#564D44]">{RESTAURANT_CONFIG.placeholders.chefName}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-sm font-semibold text-[#14372C]">Seating Capacity</dt>
                  <dd className="text-sm text-[#564D44]">{RESTAURANT_CONFIG.placeholders.capacityNote}</dd>
                </div>
                <div className="py-4 flex flex-col sm:flex-row sm:justify-between gap-1">
                  <dt className="text-sm font-semibold text-[#14372C]">Press &amp; Awards</dt>
                  <dd className="text-sm text-[#564D44]">[Add verified features or leave hidden]</dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-4 pt-4">
                <Link
                  to="/menu"
                  className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all"
                >
                  Browse the menu
                </Link>
                <Link
                  to="/reserve"
                  className="inline-flex items-center gap-2 rounded-full bg-[#F3DACB] px-7 py-3.5 text-sm font-semibold text-[#14372C] hover:bg-[#ebcbb7] active:scale-95 transition-all group"
                >
                  <span>Reserve a table</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
