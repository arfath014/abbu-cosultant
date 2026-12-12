import { Link } from 'react-router-dom';
import { Phone, MapPin, Clock, MessageCircle, ArrowUpRight, Star } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-[#08090b] text-[#9ea4b0]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:py-16">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center border border-[#d9822b]/50 bg-[#14171d] font-display text-lg font-bold text-[#d9822b]">
                {BUSINESS.monogram}
              </div>
              <div>
                <h2 className="font-display text-xl font-bold uppercase tracking-wide text-[#f5f3ee]">
                  {BUSINESS.name}
                </h2>
                <p className="font-mono text-[11px] uppercase tracking-widest text-[#9ea4b0]">
                  Also known as {BUSINESS.shortName}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#9ea4b0]">
              Local two-wheeler sales &amp; purchase assistance, practical auto consulting, and
              dedicated rexine workmanship serving riders in Jagtial, Telangana.
            </p>

            <div className="mt-5 inline-flex items-center gap-2 border border-white/10 bg-[#121418] px-3.5 py-2 text-xs text-[#f5f3ee]">
              <Star className="h-3.5 w-3.5 fill-[#d9822b] text-[#d9822b]" />
              <span className="font-semibold">
                {BUSINESS.rating.score}/{BUSINESS.rating.outOf}
              </span>
              <span className="text-[#9ea4b0]">
                {BUSINESS.rating.source} Rating ({BUSINESS.rating.reviewCount} reviews)
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f3ee]">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'Services', to: '/services' },
                { label: 'Gallery', to: '/gallery' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="inline-flex items-center gap-1 transition-colors hover:text-[#d9822b]"
                  >
                    <span>{link.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f3ee]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/two-wheelers"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#d9822b]"
                >
                  <span>Two-Wheeler Sales &amp; Purchase</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link
                  to="/services#auto-consulting"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#d9822b]"
                >
                  <span>Auto Consulting</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
              <li>
                <Link
                  to="/rexine-work"
                  className="inline-flex items-center gap-1.5 transition-colors hover:text-[#d9822b]"
                >
                  <span>Rexine Work &amp; Finishing</span>
                  <ArrowUpRight className="h-3.5 w-3.5 opacity-60" />
                </Link>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f3ee]">
                Working Hours
              </h4>
              <div className="mt-2.5 space-y-1 text-xs">
                {BUSINESS.hours.map((row) => (
                  <div key={row.days} className="flex items-center gap-2">
                    <Clock className="h-3.5 w-3.5 shrink-0 text-[#d9822b]" />
                    <span>
                      {row.days}:{' '}
                      <strong className={row.isOpen ? 'text-[#f5f3ee]' : 'text-[#d9822b]'}>
                        {row.hours}
                      </strong>
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Address & Contact */}
          <div className="lg:col-span-3">
            <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#f5f3ee]">
              Visit &amp; Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                <address className="not-italic leading-relaxed text-[#b8bec9]">
                  {BUSINESS.address.full}
                </address>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#d9822b]" />
                <a
                  href={BUSINESS.phoneHref}
                  className="font-mono text-sm font-medium text-[#f5f3ee] transition-colors hover:text-[#d9822b]"
                >
                  {BUSINESS.phoneDisplay}
                </a>
              </div>
              <div className="pt-2">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Rexine Work And Auto Consultant, I would like to connect with you.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366]/40 bg-[#121f18] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] transition-colors hover:border-[#25d366] hover:bg-[#182c22]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25d366]" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 stitch-line opacity-60" />

        <div className="mt-6 flex flex-col items-start justify-between gap-3 text-xs text-[#6f7682] sm:flex-row sm:items-center">
          <p>
            &copy; {currentYear} {BUSINESS.name}. All rights reserved.
          </p>
          <p className="font-mono">
            {BUSINESS.address.landmark} • {BUSINESS.address.city}, {BUSINESS.address.state} –{' '}
            {BUSINESS.address.postalCode}
          </p>
        </div>
      </div>
    </footer>
  );
}
