import React from 'react';
import { Link } from 'react-router-dom';
import { Flame } from 'lucide-react';
import { FaInstagram, FaFacebookF, FaXTwitter, FaWhatsapp } from 'react-icons/fa6';
import { CurvedDivider } from './CurvedDivider';
import { RESTAURANT_CONFIG } from '../data/config';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    'Hi Ember & Oak! I have a question about the menu or reservations.'
  );

  return (
    <footer className="relative mt-auto bg-[#FBF4E6]">
      <CurvedDivider fill="#14372C" variant="soft" />
      <div className="bg-[#14372C] text-[#FBF4E6]">
        <div className="mx-auto max-w-6xl px-6 sm:px-8 pt-10 pb-12 sm:pt-14 sm:pb-16">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-12">
            {/* Brand statement */}
            <div className="md:col-span-4 space-y-5">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 font-display text-3xl font-medium tracking-tight text-[#FBF4E6] hover:text-[#EFAE45] transition-colors"
              >
                <Flame className="h-6 w-6 text-[#EFAE45]" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.name}</span>
              </Link>
              <p className="max-w-xs text-sm leading-relaxed text-[#FBF4E6]/80">
                Indian spices and oak-fired warmth served slowly in a calm, sunlit room.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href={RESTAURANT_CONFIG.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4A3B] text-[#FBF4E6] hover:bg-[#EFAE45] hover:text-[#14372C] active:scale-95 transition-all"
                >
                  <FaInstagram className="h-4 w-4" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4A3B] text-[#FBF4E6] hover:bg-[#EFAE45] hover:text-[#14372C] active:scale-95 transition-all"
                >
                  <FaFacebookF className="h-4 w-4" />
                </a>
                <a
                  href={RESTAURANT_CONFIG.social.x}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="X"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4A3B] text-[#FBF4E6] hover:bg-[#EFAE45] hover:text-[#14372C] active:scale-95 transition-all"
                >
                  <FaXTwitter className="h-4 w-4" />
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#1D4A3B] text-[#EFAE45] hover:bg-[#EFAE45] hover:text-[#14372C] active:scale-95 transition-all"
                >
                  <FaWhatsapp className="h-4 w-4" />
                </a>
              </div>
            </div>

            {/* Explore links */}
            <div className="md:col-span-2">
              <h2 className="font-display text-lg text-[#EFAE45] mb-4">Explore</h2>
              <ul className="space-y-2.5 text-sm text-[#FBF4E6]/85">
                <li><Link to="/" className="hover:text-[#EFAE45] transition-colors">Home</Link></li>
                <li><Link to="/menu" className="hover:text-[#EFAE45] transition-colors">Menu</Link></li>
                <li><Link to="/story" className="hover:text-[#EFAE45] transition-colors">Our Story</Link></li>
                <li><Link to="/spaces" className="hover:text-[#EFAE45] transition-colors">Spaces</Link></li>
                <li><Link to="/gallery" className="hover:text-[#EFAE45] transition-colors">Gallery</Link></li>
                <li><Link to="/reserve" className="hover:text-[#EFAE45] transition-colors">Reserve</Link></li>
              </ul>
            </div>

            {/* Hours */}
            <div className="md:col-span-3">
              <h2 className="font-display text-lg text-[#EFAE45] mb-4">Opening Hours</h2>
              <p className="text-sm leading-relaxed text-[#FBF4E6]/90">
                Monday – Sunday
              </p>
              <p className="text-base font-medium text-[#FBF4E6] mt-1 tabular-nums">
                {RESTAURANT_CONFIG.hours.display}
              </p>
              <p className="text-xs text-[#FBF4E6]/65 mt-3">
                Walk-ins welcome. WhatsApp bookings recommended for evenings and weekends.
              </p>
            </div>

            {/* Contact */}
            <div className="md:col-span-3 space-y-2.5">
              <h2 className="font-display text-lg text-[#EFAE45] mb-4">Visit &amp; Contact</h2>
              <p className="text-sm leading-relaxed text-[#FBF4E6]/85">
                {RESTAURANT_CONFIG.address.line1}
                <br />
                {RESTAURANT_CONFIG.address.line2}
              </p>
              <div className="pt-1 space-y-1.5 text-sm">
                <a
                  href={RESTAURANT_CONFIG.phoneHref}
                  className="block text-[#FBF4E6] hover:text-[#EFAE45] transition-colors tabular-nums"
                >
                  {RESTAURANT_CONFIG.phoneDisplay}
                </a>
                <a
                  href={`mailto:${RESTAURANT_CONFIG.email}`}
                  className="block text-[#FBF4E6]/85 hover:text-[#EFAE45] transition-colors break-all"
                >
                  {RESTAURANT_CONFIG.email}
                </a>
                <a
                  href={RESTAURANT_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block pt-1 text-[#EFAE45] underline underline-offset-4 hover:opacity-80 transition-opacity"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          <div className="mt-14 pt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#FBF4E6]/15 text-xs text-[#FBF4E6]/70">
            <p>© {new Date().getFullYear()} {RESTAURANT_CONFIG.name}. All rights reserved.</p>
            <div className="flex items-center gap-6">
              <Link to="/contact" className="hover:text-[#EFAE45] transition-colors">Contact</Link>
              <Link to="/privacy" className="hover:text-[#EFAE45] transition-colors">Privacy</Link>
              <Link to="/terms" className="hover:text-[#EFAE45] transition-colors">Terms</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
