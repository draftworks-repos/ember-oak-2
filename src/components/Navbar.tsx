import React, { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, Flame } from 'lucide-react';
import { NAV_LINKS, RESTAURANT_CONFIG } from '../data/config';
import { useOverlay } from '../context/OverlayContext';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function Navbar() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const { registerOverlay } = useOverlay();

  useEffect(() => {
    registerOverlay('mobile-nav-drawer', drawerOpen);
    return () => registerOverlay('mobile-nav-drawer', false);
  }, [drawerOpen, registerOverlay]);

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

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

  const whatsappUrl = buildWhatsAppUrl(
    RESTAURANT_CONFIG.whatsappNumber,
    'Hi Ember & Oak! I would like to ask about dining or reserving a table.'
  );

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-40 px-4 pt-4 sm:px-6 lg:px-8 pointer-events-none">
        <div
          className={`pointer-events-auto mx-auto flex max-w-6xl items-center justify-between gap-4 sm:gap-8 rounded-full px-5 sm:px-7 py-2.5 sm:py-3 transition-all duration-300 ${
            scrolled
              ? 'bg-[#FBF4E6]/95 backdrop-blur-md shadow-[0_12px_36px_-12px_rgba(20,55,44,0.18)]'
              : 'bg-[#FBF4E6]/88 backdrop-blur-sm shadow-[0_8px_28px_-14px_rgba(20,55,44,0.14)]'
          }`}
        >
          {/* Logo left — single line */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 font-display text-xl sm:text-2xl font-semibold tracking-tight text-[#14372C] whitespace-nowrap shrink-0 hover:opacity-85 active:scale-[0.98] transition-all"
          >
            <Flame className="h-5 w-5 text-[#B53D24] shrink-0" aria-hidden="true" />
            <span>{RESTAURANT_CONFIG.name}</span>
          </Link>

          {/* Center links — desktop */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `relative text-sm font-medium whitespace-nowrap shrink-0 py-1 transition-colors ${
                    isActive
                      ? 'text-[#14372C] after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[2px] after:rounded-full after:bg-[#B53D24]'
                      : 'text-[#564D44] hover:text-[#14372C]'
                  }`
                }
              >
                {link.label}
              </NavLink>
            ))}
          </nav>

          {/* Right action + mobile hamburger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              to="/reserve"
              className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-5 sm:px-6 py-2.5 text-sm font-semibold text-[#FBF4E6] whitespace-nowrap shrink-0 hover:bg-[#96301B] active:scale-[0.97] transition-all shadow-[0_6px_18px_-6px_rgba(181,61,36,0.45)]"
            >
              Reserve
            </Link>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-nav-drawer"
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F3DACB] text-[#14372C] hover:bg-[#ebd0be] active:scale-95 transition-all"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          className="fixed inset-0 z-50 lg:hidden"
        >
          <div
            className="absolute inset-0 bg-[#14372C]/45 backdrop-blur-xs transition-opacity"
            onClick={() => setDrawerOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute right-0 top-0 bottom-0 flex w-[min(86vw,340px)] flex-col bg-[#FBF4E6] rounded-l-[32px] p-7 shadow-2xl">
            <div className="flex items-center justify-between">
              <Link
                to="/"
                onClick={() => setDrawerOpen(false)}
                className="inline-flex items-center gap-2 font-display text-2xl font-semibold text-[#14372C]"
              >
                <Flame className="h-5 w-5 text-[#B53D24]" aria-hidden="true" />
                <span>{RESTAURANT_CONFIG.name}</span>
              </Link>
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#F3DACB] text-[#14372C] hover:bg-[#ebd0be] active:scale-95 transition-all"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="mt-10 flex flex-col gap-2">
              <NavLink
                to="/"
                end
                className={({ isActive }) =>
                  `font-display text-3xl py-2 transition-colors ${
                    isActive ? 'text-[#B53D24]' : 'text-[#14372C] hover:text-[#B53D24]'
                  }`
                }
              >
                Home
              </NavLink>
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  className={({ isActive }) =>
                    `font-display text-3xl py-2 transition-colors ${
                      isActive ? 'text-[#B53D24]' : 'text-[#14372C] hover:text-[#B53D24]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            <div className="mt-auto pt-8 space-y-4">
              <p className="text-sm text-[#564D44]">
                Open {RESTAURANT_CONFIG.hours.shortDisplay}
              </p>
              <div className="flex flex-col gap-3">
                <Link
                  to="/reserve"
                  className="inline-flex items-center justify-center rounded-full bg-[#B53D24] px-6 py-3.5 text-sm font-semibold text-[#FBF4E6] hover:bg-[#96301B] active:scale-[0.98] transition-all"
                >
                  Reserve a table
                </Link>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-[#F3DACB] px-6 py-3.5 text-sm font-semibold text-[#14372C] hover:bg-[#ebd0be] active:scale-[0.98] transition-all"
                >
                  Message on WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
