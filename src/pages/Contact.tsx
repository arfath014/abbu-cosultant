import { Phone, MapPin, Clock, MessageCircle, Navigation } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/assets';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ContactForm } from '../components/ContactForm';

export function Contact() {
  return (
    <>
      <SeoHead
        title="Contact Us | Abbu Rexine Work And Auto Consultant, Jagtial"
        description="Contact Abbu Rexine Work And Auto Consultant at H. No. 1-1-182, Opp. Balaji Theater, Yawar Road, Jagtial, Telangana 505327. Call +91 9177586737 or send a WhatsApp enquiry."
        path="/contact"
      />

      <Hero
        compact
        eyebrow="Get In Touch • Jagtial"
        title="Contact Abbu Rexine Work & Auto Consultant"
        subtitle="Call us, message on WhatsApp, or visit our Yawar Road location opposite Balaji Theater in Jagtial for two-wheeler sales & purchase, auto consulting, or rexine work."
        image={MEDIA.autoConsulting}
        imageAlt="Classic motorcycle analog speedometer and brass key on dark workbench"
        showCallButton
      >
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      </Hero>

      <section className="bg-[#17212B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Business Details Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-[#343A40] bg-[#1D2936] p-7">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B69A6A]">
                  Business Information
                </span>
                <h2 className="mt-2 font-display text-3xl font-semibold uppercase text-[#F2EFE8]">
                  {BUSINESS.name}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#A5AEB8]">
                  Also Known As: {BUSINESS.shortName}
                </p>

                <div className="mt-6 space-y-5 border-t border-[#343A40] pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                        Phone (Click To Call)
                      </div>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-1 inline-block font-mono text-lg font-bold text-[#F2EFE8] transition-colors hover:text-[#B69A6A]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                        Address
                      </div>
                      <address className="mt-1 not-italic leading-relaxed text-[#D0D4D9]">
                        {BUSINESS.address.full}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#B69A6A]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#97A0AA]">
                        Working Hours
                      </div>
                      <div className="mt-1 space-y-1 text-[#D0D4D9]">
                        {BUSINESS.hours.map((row) => (
                          <div key={row.days}>
                            <span>{row.days}: </span>
                            <strong
                              className={row.isOpen ? 'text-[#F2EFE8]' : 'text-[#B69A6A]'}
                            >
                              {row.hours}
                            </strong>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-7 grid gap-3 sm:grid-cols-2">
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center justify-center gap-2 bg-[#B69A6A] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#17212B] hover:bg-[#C8AF82]"
                  >
                    <Phone className="h-3.5 w-3.5" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(
                      'Hello Abbu Rexine Work And Auto Consultant, I would like to connect with you.'
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#B69A6A]/50 bg-[#17212B] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#F2EFE8] hover:border-[#B69A6A]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#B69A6A]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="mt-3">
                  <a
                    href={BUSINESS.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border border-[#343A40] bg-[#131C25] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#F2EFE8] hover:border-[#B69A6A]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#B69A6A]" />
                    <span>Get Directions on Google Maps</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Enquiry Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>

          {/* Full Width Map */}
          <div className="bg-atelier-grid relative z-0 isolate mt-12 overflow-hidden border border-[#343A40] bg-[#1D2936]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#343A40] px-5 py-3.5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#B69A6A]">
                Google Maps • Jagtial, Telangana 505327
              </span>
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-[#F2EFE8] hover:text-[#B69A6A]"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <iframe
              title="Abbu Rexine Work And Auto Consultant location map on Yawar Road, Jagtial"
              src={BUSINESS.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 grayscale contrast-115 invert-[0.9] hue-rotate-180"
            />
          </div>
        </div>
      </section>
    </>
  );
}
