import React from 'react';
import { Link } from 'react-router-dom';
import { RESTAURANT_CONFIG } from '../data/config';

interface LegalPageProps {
  variant: 'privacy' | 'terms';
}

export function LegalPage({ variant }: LegalPageProps) {
  const isPrivacy = variant === 'privacy';

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-3xl px-6 sm:px-8">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
          {RESTAURANT_CONFIG.name} · Legal placeholder
        </p>
        <h1 className="font-display mt-3 text-4xl sm:text-5xl text-[#14372C] tracking-tight">
          {isPrivacy ? 'Privacy Policy' : 'Terms of Service'}
        </h1>
        <p className="mt-4 text-sm text-[#564D44]">
          Last updated: [Insert Date] — Please review and adapt this template to match your local
          hospitality regulations before publishing.
        </p>

        <div className="mt-10 space-y-8 text-base leading-relaxed text-[#564D44]">
          {isPrivacy ? (
            <>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">1. Information we collect</h2>
                <p>
                  This website does not store reservation details on a backend server. When you
                  choose to reserve a table or order a dish, the information you type is formatted
                  locally in your browser so you can send it directly via WhatsApp or email.
                </p>
              </section>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">2. Third-party links</h2>
                <p>
                  Links to WhatsApp, Google Maps, and social media channels are governed by those
                  platforms’ own privacy policies once you leave this site.
                </p>
              </section>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">3. Contact for data requests</h2>
                <p>
                  For any privacy enquiries, contact us at{' '}
                  <a
                    href={`mailto:${RESTAURANT_CONFIG.email}`}
                    className="text-[#14372C] underline underline-offset-4"
                  >
                    {RESTAURANT_CONFIG.email}
                  </a>{' '}
                  or visit {RESTAURANT_CONFIG.address.full}.
                </p>
              </section>
            </>
          ) : (
            <>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">1. Menu &amp; pricing</h2>
                <p>
                  Menu items, descriptions, seasonal availability, and prices shown in{' '}
                  {RESTAURANT_CONFIG.currency} are subject to change without notice. Applicable
                  taxes and service charges will be confirmed at the restaurant or on your WhatsApp
                  order summary.
                </p>
              </section>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">2. Table reservations</h2>
                <p>
                  Submitting a reservation request via WhatsApp does not guarantee seating until
                  confirmed by the {RESTAURANT_CONFIG.name} host team. Please inform us of any
                  allergies or dietary requirements when confirming.
                </p>
              </section>
              <section className="space-y-2.5">
                <h2 className="font-display text-2xl text-[#14372C]">3. Guest quotes &amp; media</h2>
                <p>
                  Sample testimonials displayed during development are placeholders marked for
                  replacement prior to live launch.
                </p>
              </section>
            </>
          )}
        </div>

        <div className="mt-12 pt-8 border-t border-[#14372C]/12 flex flex-wrap gap-6 text-sm font-medium">
          <Link to="/" className="text-[#14372C] hover:text-[#B53D24] transition-colors">
            ← Back to Home
          </Link>
          <Link
            to={isPrivacy ? '/terms' : '/privacy'}
            className="text-[#564D44] hover:text-[#14372C] transition-colors"
          >
            Read {isPrivacy ? 'Terms of Service' : 'Privacy Policy'}
          </Link>
        </div>
      </div>
    </div>
  );
}
