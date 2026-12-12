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
          ? 'border-b border-[#343A40] bg-[#131C25]/95 backdrop-blur-xl shadow-[0_12px_32px_rgba(8,13,18,0.45)]'
          : 'border-b border-[#343A40]/70 bg-[#17212B]/90 backdrop-blur-md'
      }`}
    >
      {/* Top utility strip on desktop */}
      <div className="hidden border-b border-[#343A40]/70 bg-[#111922] lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-1.5 text-xs text-[#A5AEB8]">
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#B69A6A]" />
              <span>
                {BUSINESS.address.houseNo}, {BUSINESS.address.landmark}, {BUSINESS.address.street},{' '}
                {BUSINESS.address.city}
              </span>
            </span>
          </div>
          <div className="flex items-center gap-6 font-mono text-[11px]">
            <span>Mon – Sat: 9:00 AM – 8:30 PM</span>
            <span className="text-[#B69A6A]">Sun: Closed</span>
            <a
              href={BUSINESS.phoneHref}
              className="inline-flex items-center gap-1.5 text-[#F2EFE8] transition-colors hover:text-[#B69A6A]"
            >
              <Phone className="h-3 w-3 text-[#B69A6A]" />
              {BUSINESS.phoneDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link to="/" className="group flex items-center gap-3 focus:outline-none">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#B69A6A]/55 bg-[#1D2936] font-display text-lg font-bold tracking-wider text-[#B69A6A] transition-colors group-hover:border-[#B69A6A] group-hover:bg-[#B69A6A] group-hover:text-[#17212B]">
            {BUSINESS.monogram}
          </div>
          <div className="min-w-0">
            <div className="truncate font-display text-lg font-semibold uppercase tracking-wide text-[#F2EFE8] sm:text-xl">
              Abbu Rexine Work
            </div>
            <div className="truncate font-mono text-[10px] uppercase tracking-[0.22em] text-[#A5AEB8]">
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
                  isActive ? 'text-[#F2EFE8]' : 'text-[#A5AEB8] hover:text-[#F2EFE8]'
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
                      className="absolute inset-x-2.5 -bottom-[1px] h-[2px] bg-[#B69A6A]"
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
            className="inline-flex whitespace-nowrap items-center gap-1.5 border border-[#343A40] bg-[#1D2936] px-3 py-2 text-[11px] xl:text-xs font-semibold uppercase tracking-wider text-[#F2EFE8] transition-colors hover:border-[#B69A6A] hover:text-[#B69A6A]"
          >
            <Phone className="h-3.5 w-3.5 text-[#B69A6A]" />
            <span>Call Now</span>
          </a>
          <a
            href={buildWhatsAppUrl(
              'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire about your services.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex whitespace-nowrap items-center gap-1.5 bg-[#B69A6A] px-3.5 py-2 text-[11px] xl:text-xs font-bold uppercase tracking-wider text-[#17212B] transition-colors hover:bg-[#C8AF82]"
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
          className="inline-flex h-10 w-10 items-center justify-center border border-[#343A40] bg-[#1D2936] text-[#F2EFE8] lg:hidden"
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
            className="overflow-hidden border-t border-[#343A40] bg-[#131C25] lg:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col px-4 py-4">
              {NAV_ITEMS.map((item, idx) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `flex items-center justify-between border-b border-[#343A40]/60 py-3.5 text-sm font-semibold uppercase tracking-[0.14em] ${
                      isActive ? 'text-[#B69A6A]' : 'text-[#F2EFE8]'
                    }`
                  }
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs text-[#97A0AA]">0{idx + 1}</span>
                </NavLink>
              ))}

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center justify-center gap-2 border border-[#343A40] bg-[#1D2936] py-3 text-xs font-semibold uppercase tracking-wider text-[#F2EFE8]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#B69A6A]" />
                  <span>Call</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[#B69A6A] py-3 text-xs font-bold uppercase tracking-wider text-[#17212B]"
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
