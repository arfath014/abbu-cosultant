import { MapPin, Navigation, Phone, Clock, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function LocationSection() {
  return (
    <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Address & Hours */}
          <div className="flex flex-col justify-between border border-white/10 bg-[#121418] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                <span className="h-[1px] w-6 bg-[#d9822b]" />
                <span>Visit Our Jagtial Location</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold uppercase text-[#f5f3ee] sm:text-4xl">
                Opp. Balaji Theater, Yawar Road
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                Conveniently positioned on Yawar Road in Balaji Nagar / Puranipet, Jagtial for
                in-person vehicle discussions, auto consulting, and rexine work enquiries.
              </p>

              <div className="mt-7 space-y-5 border-t border-white/10 pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                      Shop Address
                    </div>
                    <address className="mt-1 not-italic leading-relaxed text-[#f5f3ee]">
                      {BUSINESS.address.full}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                      Business Hours
                    </div>
                    <div className="mt-1 space-y-1 text-[#f5f3ee]">
                      {BUSINESS.hours.map((row) => (
                        <div key={row.days}>
                          <span>{row.days}: </span>
                          <span className={row.isOpen ? 'font-semibold' : 'text-[#d9822b] font-semibold'}>
                            {row.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                      Phone &amp; WhatsApp
                    </div>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 block font-mono text-base font-semibold text-[#f5f3ee] hover:text-[#d9822b]"
                    >
                      {BUSINESS.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] transition-colors hover:bg-[#e89b48]"
              >
                <Navigation className="h-4 w-4" />
                <span>Get Directions</span>
              </a>
              <a
                href={buildWhatsAppUrl(
                  'Hello Abbu Rexine Work And Auto Consultant, I am planning to visit your Jagtial shop.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
              >
                <MessageCircle className="h-4 w-4 text-[#25d366]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="relative min-h-[340px] overflow-hidden border border-white/10 bg-[#121418] lg:col-span-7">
            <iframe
              title="Map showing Balaji Theater, Yawar Road, Jagtial, Telangana 505327"
              src={BUSINESS.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
            />
            <div className="pointer-events-none absolute bottom-3 left-3 border border-white/15 bg-[#0b0c0e]/90 px-3 py-1.5 font-mono text-[11px] text-[#f5f3ee] backdrop-blur-sm">
              Landmark: {BUSINESS.address.landmark} • {BUSINESS.address.city}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
