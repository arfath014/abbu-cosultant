import { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Phone, MessageCircle, MapPin } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Two-Wheelers', to: '/two-wheelers' },
  { label: 'Rexine Work', to: '/rexine-work' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Contact Us', to: '/contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-white/10 bg-[#0b0c0e]/92 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.45)]'
          : 'border-b border-white/5 bg-[#0b0c0e]/80 backdrop-blur-md'
      }`}
    >
      {/* Top utility bar on desktop */}
      <div className="hidden border-b border-white/5 bg-[#0e1014] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-[#9ea4b0]">
          <div className="flex items-center gap-5">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#d9822b]" />
              <span>
                {BUSINESS.address.houseNo}, {BUSINESS.address.landmark}, {BUSINESS.address.street},{' '}
                {BUSINESS.address.city}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>Mon – Sat: 9:00 AM – 8:30 PM</span>
            <span className="text-[#d9822b]">Sun: Closed</span>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#f5f3ee] transition-colors hover:text-[#d9822b]"
            >
              <Phone className="h-3 w-3 text-[#d9822b]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          {/* Geometric emblem (typographic/architectural badge, not a fake logo claim) */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#d9822b]/50 bg-[#14171d] font-display text-lg font-bold tracking-wider text-[#d9822b] transition-colors group-hover:border-[#d9822b] group-hover:bg-[#d9822b] group-hover:text-[#0b0c0e]">
            {BUSINESS.monogram}
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-lg font-bold uppercase tracking-wide text-[#f5f3ee] sm:text-xl">
              Abbu Rexine Work
            </div>
            <div className="truncate font-mono text-[10px] uppercase tracking-[0.2em] text-[#9ea4b0]">
              &amp; Auto Consultant • Jagtial
            </div>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav aria-label="Main Navigation" className="hidden items-center gap-0.5 xl:gap-1.5 lg:flex">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative whitespace-nowrap px-2.5 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-[0.1em] xl:tracking-[0.12em] transition-colors ${
                  isActive ? 'text-[#f5f3ee]' : 'text-[#9ea4b0] hover:text-[#f5f3ee]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2.5 -bottom-[1px] h-[2px] bg-[#d9822b]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Right Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <a
            href={BUSINESS.phoneHref}
            className="inline-flex whitespace-nowrap items-center gap-1.5 border border-white/15 bg-[#14171d] px-3 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] transition-colors hover:border-[#d9822b] hover:text-[#d9822b]"
          >
            <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire about your services.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex whitespace-nowrap items-center gap-1.5 bg-[#d9822b] px-3.5 py-2 text-[11px] xl:text-xs font-bold uppercase tracking-wider text-[#0b0c0e] transition-colors hover:bg-[#e89b48]"
          >
            <MessageCircle className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 bg-[#14171d] text-[#f5f3ee] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeInOut' }}
            className="overflow-hidden border-t border-white/10 bg-[#101216] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-4 py-4">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-white/5 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] ${
                      isActive ? 'text-[#d9822b]' : 'text-[#f5f3ee]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#6f7682]">0{idx + 1}</span>
                </NavLink>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-white/15 bg-[#181b21] py-3 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
                  <span>Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#d9822b] py-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
