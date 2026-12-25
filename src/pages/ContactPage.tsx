import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Clock, Mail, MapPin, Phone, ArrowRight } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { RESTAURANT_CONFIG } from '../data/config';
import { getOpenStatus } from '../utils/hours';
import { buildWhatsAppUrl } from '../utils/whatsapp';
import { AssetImage } from '../components/AssetImage';

export function ContactPage() {
  const openStatus = useMemo(
    () =>
      getOpenStatus(
        new Date(),
        RESTAURANT_CONFIG.hours.openHour,
        RESTAURANT_CONFIG.hours.closeHour
      ),
    []
  );

  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    'Hi Ember & Oak! I have a question about visiting you.'
  );

  return (
    <div className="pt-28 pb-20 sm:pt-36 sm:pb-28 bg-[#FBF4E6]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#B53D24]">
                Visit Us
              </p>
              <h1 className="font-display mt-3 text-4xl sm:text-5xl lg:text-6xl text-[#14372C] leading-[1.05] tracking-tight">
                Contact &amp; Directions
              </h1>
              <p className="mt-4 text-base text-[#564D44] max-w-md">
                Call our host desk, send a quick note on WhatsApp, or stop by during our daily
                service hours.
              </p>
            </div>

            <div className="rounded-[32px] bg-[#F3DACB]/65 p-7 sm:p-9 space-y-6">
              <div className="flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#B53D24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#14372C]">Opening hours</p>
                  <p className="text-sm text-[#564D44] mt-0.5">
                    {RESTAURANT_CONFIG.hours.display}
                  </p>
                  <p className="text-xs font-medium text-[#14372C] mt-1">
                    {openStatus.label} · {openStatus.detail}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#B53D24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#14372C]">Address</p>
                  <p className="text-sm text-[#564D44] mt-0.5">
                    {RESTAURANT_CONFIG.address.line1}
                    <br />
                    {RESTAURANT_CONFIG.address.line2}
                  </p>
                  <a
                    href={RESTAURANT_CONFIG.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 mt-2 text-sm font-semibold text-[#B53D24] hover:underline underline-offset-4"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#B53D24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#14372C]">Phone</p>
                  <a
                    href={RESTAURANT_CONFIG.phoneHref}
                    className="text-sm text-[#564D44] hover:text-[#14372C] transition-colors mt-0.5 block tabular-nums"
                  >
                    {RESTAURANT_CONFIG.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="h-5 w-5 text-[#B53D24] mt-0.5 shrink-0" aria-hidden="true" />
                <div>
                  <p className="font-semibold text-[#14372C]">Email</p>
                  <a
                    href={`mailto:${RESTAURANT_CONFIG.email}`}
                    className="text-sm text-[#564D44] hover:text-[#14372C] transition-colors mt-0.5 block break-all"
                  >
                    {RESTAURANT_CONFIG.email}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-4">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 rounded-full bg-[#B53D24] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-95 transition-all"
              >
                <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <Link
                to="/reserve"
                className="inline-flex items-center gap-2 rounded-full bg-[#14372C] px-7 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#1D4A3B] active:scale-95 transition-all"
              >
                <span>Reserve a table</span>
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="arch-frame overflow-hidden aspect-[4/5] w-full max-w-[480px] mx-auto lg:ml-auto shadow-[0_28px_60px_-24px_rgba(20,55,44,0.24)]">
              <AssetImage
                assetKey="space_hall"
                alt="Main dining room at Ember & Oak"
                loading="eager"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
