import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { Phone, CalendarDays, MapPin, MessageCircle, X } from 'lucide-react';
import { FaWhatsapp } from 'react-icons/fa6';
import { RESTAURANT_CONFIG } from '../data/config';
import { useOverlay } from '../context/OverlayContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function FloatingContact() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const { hasOpenOverlay } = useOverlay();

  useEffect(() => {
    if (hasOpenOverlay && open) {
      setOpen(false);
    }
  }, [hasOpenOverlay, open]);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (e: MouseEvent | TouchEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('mousedown', onPointerDown);
    document.addEventListener('touchstart', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onPointerDown);
      document.removeEventListener('touchstart', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open]);

  if (hasOpenOverlay) {
    return null;
  }

  const orderUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    'Hi Ember & Oak! I would like to place an order or enquire about today’s menu.'
  );

  return (
    <div
      ref={containerRef}
      className="fixed bottom-5 right-5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5"
    >
      {open && (
        <div
          role="menu"
          aria-label="Quick contact options"
          className="flex flex-col items-end gap-2.5 mb-1"
        >
          <a
            role="menuitem"
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-full bg-[#FBF4E6] pl-4 pr-2 py-2 text-sm font-medium text-[#14372C] shadow-[0_12px_28px_-8px_rgba(20,55,44,0.28)] hover:bg-[#F3DACB] active:scale-95 transition-all whitespace-nowrap"
          >
            <span>Order on WhatsApp</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#1E6B45] text-white">
              <FaWhatsapp className="h-4 w-4" />
            </span>
          </a>

          <a
            role="menuitem"
            href={RESTAURANT_CONFIG.phoneHref}
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-full bg-[#FBF4E6] pl-4 pr-2 py-2 text-sm font-medium text-[#14372C] shadow-[0_12px_28px_-8px_rgba(20,55,44,0.28)] hover:bg-[#F3DACB] active:scale-95 transition-all whitespace-nowrap"
          >
            <span>Call Now</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#14372C] text-[#FBF4E6]">
              <Phone className="h-4 w-4" />
            </span>
          </a>

          <Link
            role="menuitem"
            to="/reserve"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-full bg-[#FBF4E6] pl-4 pr-2 py-2 text-sm font-medium text-[#14372C] shadow-[0_12px_28px_-8px_rgba(20,55,44,0.28)] hover:bg-[#F3DACB] active:scale-95 transition-all whitespace-nowrap"
          >
            <span>Reserve</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#B53D24] text-[#FBF4E6]">
              <CalendarDays className="h-4 w-4" />
            </span>
          </Link>

          <a
            role="menuitem"
            href={RESTAURANT_CONFIG.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="group flex items-center gap-3 rounded-full bg-[#FBF4E6] pl-4 pr-2 py-2 text-sm font-medium text-[#14372C] shadow-[0_12px_28px_-8px_rgba(20,55,44,0.28)] hover:bg-[#F3DACB] active:scale-95 transition-all whitespace-nowrap"
          >
            <span>Directions</span>
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EFAE45] text-[#14372C]">
              <MapPin className="h-4 w-4" />
            </span>
          </a>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={open ? 'Close quick contact menu' : 'Open quick contact menu'}
        aria-expanded={open}
        className={`inline-flex h-14 w-14 items-center justify-center rounded-full shadow-[0_14px_30px_-8px_rgba(20,55,44,0.4)] active:scale-95 transition-all ${
          open
            ? 'bg-[#14372C] text-[#FBF4E6]'
            : 'bg-[#B53D24] text-[#FBF4E6] hover:bg-[#96301B]'
        }`}
      >
        {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
      </button>
    </div>
  );
}
