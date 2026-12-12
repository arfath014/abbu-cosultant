import { MapPin, Navigation, Phone, Clock, MessageCircle } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';

export function LocationSection() {
  return (
    <section className="border-t border-[#343A40] bg-[#131C25] py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Address & Hours */}
          <div className="flex flex-col justify-between border border-[#343A40] bg-[#1D2936] p-7 sm:p-9 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B69A6A]">
                <span className="h-[1px] w-6 bg-[#B69A6A]" />
                <span>Visit Our Jagtial Location</span>
              </div>
              <h2 className="mt-3 font-display text-3xl font-semibold uppercase text-[#F2EFE8] sm:text-4xl">
                Opp. Balaji Theater, Yawar Road
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C2C7CE]">
                Conveniently positioned on Yawar Road in Balaji Nagar / Puranipet, Jagtial for
                in-person vehicle discussions, auto consulting, and rexine work enquiries.
              </p>

              <div className="mt-7 space-y-5 border-t border-[#343A40] pt-6 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                      Shop Address
                    </div>
                    <address className="mt-1 not-italic leading-relaxed text-[#F2EFE8]">
                      {BUSINESS.address.full}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                      Business Hours
                    </div>
                    <div className="mt-1 space-y-1 text-[#F2EFE8]">
                      {BUSINESS.hours.map((row) => (
                        <div key={row.days}>
                          <span>{row.days}: </span>
                          <span
                            className={row.isOpen ? 'font-semibold' : 'font-semibold text-[#B69A6A]'}
                          >
                            {row.hours}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                      Phone &amp; WhatsApp
                    </div>
                    <a
                      href={BUSINESS.phoneHref}
                      className="mt-1 block font-mono text-base font-semibold text-[#F2EFE8] hover:text-[#B69A6A]"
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
                className="inline-flex items-center gap-2 bg-[#B69A6A] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#17212B] transition-colors hover:bg-[#C8AF82]"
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
                className="inline-flex items-center gap-2 border border-[#B69A6A]/45 bg-[#17212B] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EFE8] hover:border-[#B69A6A] hover:bg-[#233140]"
              >
                <MessageCircle className="h-4 w-4 text-[#B69A6A]" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Interactive Map Embed */}
          <div className="bg-atelier-grid relative z-0 isolate min-h-[340px] overflow-hidden border border-[#343A40] bg-[#17212B] lg:col-span-7">
            <iframe
              title="Map showing Balaji Theater, Yawar Road, Jagtial, Telangana 505327"
              src={BUSINESS.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-full min-h-[340px] w-full border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180"
            />
            <div className="pointer-events-none absolute bottom-3 left-3 border border-[#343A40] bg-[#131C25]/92 px-3 py-1.5 font-mono text-[11px] text-[#F2EFE8] backdrop-blur-sm">
              Landmark: {BUSINESS.address.landmark} • {BUSINESS.address.city}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
