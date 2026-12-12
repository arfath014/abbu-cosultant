import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowRight, CheckCircle2 } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/assets';
import { SERVICES } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FinalCta } from '../components/FinalCta';

export function Services() {
  const [salesService, consultingService, rexineService] = SERVICES;

  return (
    <>
      <SeoHead
        title="Services | Abbu Rexine Work And Auto Consultant, Jagtial"
        description="Explore Two-Wheeler Sales & Purchase, Auto Consulting, and Rexine Work at Abbu Rexine Work And Auto Consultant in Jagtial, Telangana."
        path="/services"
        schemaType="Service"
      />

      <Hero
        compact
        eyebrow="What We Offer"
        title="Focused Automotive & Rexine Services"
        subtitle="Three dedicated service areas in Jagtial — two-wheeler sales & purchase, auto consulting, and rexine work — backed by direct phone and WhatsApp support."
        image={MEDIA.motorcycleRearSeat}
        imageAlt="Street motorcycle rear view with ribbed black rexine seat"
        primaryCta={{ label: 'Contact Us', to: '/contact' }}
        showCallButton
      >
        <Breadcrumbs items={[{ label: 'Services' }]} />
      </Hero>

      {/* SERVICE 01 — Split Asymmetric Layout */}
      <section id={salesService.id} className="bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="lg:col-span-6"
            >
              <div className="relative overflow-hidden border border-white/10 bg-[#121418] p-2">
                <img
                  src={salesService.image}
                  alt={salesService.imageAlt}
                  loading="lazy"
                  className="aspect-[16/10] w-full object-cover"
                />
                <span className="absolute top-5 left-5 border border-[#d9822b]/50 bg-[#0b0c0e]/90 px-3 py-1 font-mono text-xs font-bold text-[#d9822b]">
                  SERVICE {salesService.index}
                </span>
              </div>
            </motion.div>

            <div className="lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                01 • Buying &amp; Selling Support
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#f5f3ee] sm:text-5xl">
                {salesService.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b8bec9] sm:text-base">
                {salesService.description}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee]">
                  What Customers Can Enquire About
                </h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[#9ea4b0]">
                  {salesService.enquiryTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/two-wheelers"
                  className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] hover:bg-[#e89b48]"
                >
                  <span>Open Two-Wheelers Page</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#121418] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#d9822b]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(salesService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICE 02 — Reversed Architectural Spotlight Band */}
      <section
        id="auto-consulting"
        className="border-t border-white/10 bg-[#101216] py-16 lg:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 border border-white/10 bg-[#14171d] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                02 • Advisory &amp; Guidance
              </span>
              <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#f5f3ee] sm:text-5xl">
                {consultingService.title}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#b8bec9] sm:text-base">
                {consultingService.description}
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {consultingService.enquiryTopics.map((topic) => (
                  <div
                    key={topic}
                    className="border border-white/10 bg-[#0b0c0e]/70 p-3.5 text-xs leading-relaxed text-[#b8bec9]"
                  >
                    <span className="mb-1 block font-mono text-[10px] text-[#d9822b]">
                      CONSULTATION TOPIC
                    </span>
                    {topic}
                  </div>
                ))}
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] hover:bg-[#e89b48]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call Now</span>
                </a>
                <a
                  href={buildWhatsAppUrl(consultingService.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  <span>WhatsApp Consulting</span>
                </a>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="order-1 lg:order-2 lg:col-span-6"
            >
              <div className="relative overflow-hidden border border-white/10 bg-[#0b0c0e]">
                <img
                  src={consultingService.image}
                  alt={consultingService.imageAlt}
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="border-t border-white/10 px-4 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                  Service {consultingService.index} • Practical Decision Support
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SERVICE 03 — Full-Width Editorial Frame */}
      <section id={rexineService.id} className="border-t border-white/10 bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="overflow-hidden border border-white/10 bg-[#121418]">
            <div className="relative aspect-[21/9] min-h-[260px] w-full overflow-hidden bg-[#0b0c0e]">
              <img
                src={rexineService.image}
                alt={rexineService.imageAlt}
                loading="lazy"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#121418] via-[#121418]/35 to-transparent" />
              <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                    Service {rexineService.index} • Craft &amp; Upholstery
                  </span>
                  <h2 className="mt-1 font-display text-4xl font-bold uppercase text-[#f5f3ee] sm:text-5xl">
                    {rexineService.title}
                  </h2>
                </div>
              </div>
            </div>

            <div className="grid gap-8 p-6 sm:p-10 lg:grid-cols-12">
              <div className="lg:col-span-6">
                <p className="text-sm leading-relaxed text-[#b8bec9] sm:text-base">
                  {rexineService.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to="/rexine-work"
                    className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] hover:bg-[#e89b48]"
                  >
                    <span>Explore Rexine Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <a
                    href={BUSINESS.phoneHref}
                    className="inline-flex items-center gap-2 border border-white/15 bg-[#181b21] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#d9822b]"
                  >
                    <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
                    <span>Call Now</span>
                  </a>
                  <a
                    href={buildWhatsAppUrl(rexineService.whatsappMessage)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
                  >
                    <MessageCircle className="h-4 w-4 text-[#25d366]" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              <div className="border-t border-white/10 pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-[#f5f3ee]">
                  Enquiry Scope
                </h3>
                <ul className="mt-4 space-y-2.5 text-sm text-[#9ea4b0]">
                  {rexineService.enquiryTopics.map((topic) => (
                    <li key={topic} className="flex items-start gap-2.5">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FinalCta />
    </>
  );
}
