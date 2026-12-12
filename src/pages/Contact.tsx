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
        description="Contact Abbu Rexine Work And Auto Consultant at H. No. 1-1-182, Opp. Balaji Theater, Yawar Road, Jagtial, Telangana 505327. Call +91 98667 72118 or send a WhatsApp enquiry."
        path="/contact"
      />

      <Hero
        compact
        eyebrow="Get In Touch • Jagtial"
        title="Contact Abbu Rexine Work & Auto Consultant"
        subtitle="Call us, message on WhatsApp, or visit our Yawar Road location opposite Balaji Theater in Jagtial for two-wheeler sales & purchase, auto consulting, or rexine work."
        image={MEDIA.autoConsulting}
        imageAlt="Motorcycle key and instrument cluster on dark workbench"
        showCallButton
      >
        <Breadcrumbs items={[{ label: 'Contact Us' }]} />
      </Hero>

      <section className="bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Business Details Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="border border-white/10 bg-[#121418] p-7">
                <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                  Business Information
                </span>
                <h2 className="mt-2 font-display text-3xl font-bold uppercase text-[#f5f3ee]">
                  {BUSINESS.name}
                </h2>
                <p className="mt-1 font-mono text-xs uppercase tracking-wider text-[#9ea4b0]">
                  Also Known As: {BUSINESS.shortName}
                </p>

                <div className="mt-6 space-y-5 border-t border-white/10 pt-6 text-sm">
                  <div className="flex items-start gap-3">
                    <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                        Phone (Click To Call)
                      </div>
                      <a
                        href={BUSINESS.phoneHref}
                        className="mt-1 inline-block font-mono text-lg font-bold text-[#f5f3ee] transition-colors hover:text-[#d9822b]"
                      >
                        {BUSINESS.phoneDisplay}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                        Address
                      </div>
                      <address className="mt-1 not-italic leading-relaxed text-[#e2e6ed]">
                        {BUSINESS.address.full}
                      </address>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#d9822b]" />
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                        Working Hours
                      </div>
                      <div className="mt-1 space-y-1 text-[#e2e6ed]">
                        {BUSINESS.hours.map((row) => (
                          <div key={row.days}>
                            <span>{row.days}: </span>
                            <strong
                              className={row.isOpen ? 'text-[#f5f3ee]' : 'text-[#d9822b]'}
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
                    className="inline-flex items-center justify-center gap-2 bg-[#d9822b] px-4 py-3 text-xs font-bold uppercase tracking-wider text-[#0b0c0e] hover:bg-[#e89b48]"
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
                    className="inline-flex items-center justify-center gap-2 border border-[#25d366]/50 bg-[#122019] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] hover:border-[#25d366]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#25d366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>

                <div className="mt-3">
                  <a
                    href={BUSINESS.maps.directionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 border border-white/15 bg-[#181b21] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] hover:border-[#d9822b]"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#d9822b]" />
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
          <div className="mt-12 overflow-hidden border border-white/10 bg-[#121418]">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 px-5 py-3.5">
              <span className="font-mono text-xs uppercase tracking-[0.2em] text-[#d9822b]">
                Google Maps • Jagtial, Telangana 505327
              </span>
              <a
                href={BUSINESS.maps.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs uppercase tracking-wider text-[#f5f3ee] hover:text-[#d9822b]"
              >
                Open in Google Maps &rarr;
              </a>
            </div>
            <iframe
              title="Abbu Rexine Work And Auto Consultant location map on Yawar Road, Jagtial"
              src={BUSINESS.maps.embedUrl}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="h-[360px] w-full border-0 grayscale contrast-125 invert-[0.9] hue-rotate-180"
            />
          </div>
        </div>
      </section>
    </>
  );
}
