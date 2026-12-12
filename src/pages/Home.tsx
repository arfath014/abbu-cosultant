import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Star,
  MapPin,
  Clock,
  ShieldCheck,
  MessageSquare,
  Wrench,
  Bike,
} from 'lucide-react';
import { BUSINESS } from '../data/business';
import { MEDIA } from '../data/assets';
import { SERVICES } from '../data/services';
import { GALLERY_ITEMS } from '../data/gallery';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { SectionHeader } from '../components/SectionHeader';
import { ServiceCard } from '../components/ServiceCard';
import { Gallery } from '../components/Gallery';
import { LocationSection } from '../components/LocationSection';
import { FinalCta } from '../components/FinalCta';

const WHY_CHOOSE_ITEMS = [
  {
    icon: Bike,
    code: '01',
    title: 'Focused Two-Wheeler Assistance',
    text: 'Clear support for both buyers and sellers exploring motorcycles and scooters in Jagtial.',
  },
  {
    icon: MessageSquare,
    code: '02',
    title: 'Practical Auto Consulting',
    text: 'Direct, straightforward guidance so you can make an informed two-wheeler decision.',
  },
  {
    icon: Wrench,
    code: '03',
    title: 'Dedicated Rexine Craft',
    text: 'In-shop rexine work focused on neat seams, comfortable fitment, and durable finishing.',
  },
  {
    icon: MapPin,
    code: '04',
    title: 'Accessible Jagtial Location',
    text: 'Easy-to-reach address opposite Balaji Theater on Yawar Road, open Monday to Saturday.',
  },
];

export function Home() {
  const featuredGallery = GALLERY_ITEMS.slice(0, 6);

  return (
    <>
      <SeoHead
        title="Abbu Rexine Work And Auto Consultant | Two-Wheelers & Rexine Work in Jagtial"
        description="Abbu Rexine Work And Auto Consultant (Abbu Auto Consultant) in Jagtial, Telangana. Two-wheeler sales & purchase assistance, auto consulting, and rexine work opposite Balaji Theater, Yawar Road."
        path="/"
      />

      {/* 1. Premium Hero Section */}
      <Hero
        eyebrow="Jagtial, Telangana • Opp. Balaji Theater"
        title="Abbu Rexine Work & Auto Consultant"
        subtitle="Two-wheeler sales & purchase assistance, practical auto consulting, and quality rexine workmanship on Yawar Road, Jagtial — built around direct communication and dependable local service."
        image={MEDIA.heroMotorcycle}
        imageAlt="Street motorcycle with stitched black rexine seat under warm directional lighting"
        primaryCta={{ label: 'Contact Us', to: '/contact' }}
        secondaryCta={{ label: 'Explore Our Services', to: '/services' }}
        whatsappMessage="Hello Abbu Rexine Work And Auto Consultant, I visited your website and would like to make an enquiry."
      />

      {/* Quick Telemetry Strip */}
      <section className="border-b border-white/10 bg-[#101216]">
        <div className="mx-auto grid max-w-7xl divide-y divide-white/10 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3.5 px-6 py-4">
            <MapPin className="h-5 w-5 shrink-0 text-[#d9822b]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#9ea4b0]">Location</div>
              <div className="font-semibold text-[#f5f3ee]">
                {BUSINESS.address.landmark}, {BUSINESS.address.street}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 px-6 py-4">
            <Clock className="h-5 w-5 shrink-0 text-[#d9822b]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#9ea4b0]">Working Hours</div>
              <div className="font-semibold text-[#f5f3ee]">Mon – Sat: 9:00 AM – 8:30 PM</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 px-6 py-4">
            <Star className="h-5 w-5 shrink-0 fill-[#d9822b] text-[#d9822b]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#9ea4b0]">Google Rating</div>
              <div className="font-semibold text-[#f5f3ee]">
                {BUSINESS.rating.score}/{BUSINESS.rating.outOf} ({BUSINESS.rating.reviewCount}{' '}
                reviews)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Introduction */}
      <section className="bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="About The Business"
                title="Three Focused Services Under One Jagtial Roof"
                description="Also known locally as Abbu Auto Consultant, our shop on Yawar Road brings together two-wheeler sales & purchase assistance, auto consulting, and rexine work."
              />
              <p className="mt-5 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">
                Whether you are visiting to enquire about buying or selling a two-wheeler, seeking
                clear advice before making a decision, or looking for neat rexine work, we keep the
                process straightforward and accessible in person, by phone, or on WhatsApp.
              </p>

              <div className="mt-7 grid gap-3 sm:grid-cols-3">
                {[
                  { num: '01', label: 'Two-Wheeler Sales & Purchase' },
                  { num: '02', label: 'Auto Consulting' },
                  { num: '03', label: 'Rexine Work' },
                ].map((act) => (
                  <div
                    key={act.num}
                    className="border border-white/10 bg-[#121418] p-3.5"
                  >
                    <span className="font-mono text-xs text-[#d9822b]">{act.num}</span>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#f5f3ee]">
                      {act.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 border border-[#d9822b]/50 bg-[#14171d] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#f5f3ee] transition-colors hover:bg-[#d9822b] hover:text-[#0b0c0e]"
                >
                  <span>Read About Us</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5 }}
              className="relative lg:col-span-6"
            >
              <div className="relative overflow-hidden border border-white/10 bg-[#121418] p-2">
                <img
                  src={MEDIA.rexineDetailBench}
                  alt="Rexine upholstery workbench showcase (illustrative visual)"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="mt-2 flex items-center justify-between border-t border-white/10 px-3 py-2 font-mono text-[11px] text-[#9ea4b0]">
                  <span>ABBU REXINE WORK &amp; AUTO CONSULTANT</span>
                  <span className="text-[#d9822b]">JAGTIAL • 505327</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Our Services */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Core Offerings"
              title="Our Services"
              description="Dedicated local support across two-wheeler buying and selling, consulting, and rexine craft."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#d9822b] hover:text-[#e89b48]"
            >
              <span>View All Services</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICES.map((service, idx) => (
              <ServiceCard key={service.id} service={service} index={idx} />
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="border-t border-white/10 bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="Straightforward Assistance, Local Presence"
            description="We focus on clear communication, accessible service hours, and honest help for Jagtial two-wheeler owners and buyers."
          />

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.code}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="border border-white/10 bg-[#121418] p-6 transition-colors hover:border-[#d9822b]/45"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#d9822b]/35 bg-[#0b0c0e] text-[#d9822b]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#6f7682]">{item.code}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold uppercase tracking-wide text-[#f5f3ee]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ea4b0]">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Gallery */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Visual Showcase"
              title="Featured Gallery"
              description="Click any visual to inspect it in full detail. Illustrative automotive & rexine imagery is clearly marked and structured for effortless replacement with shop photos."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 border border-white/15 bg-[#121418] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#d9822b]"
            >
              <span>Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#d9822b]" />
            </Link>
          </div>

          <Gallery items={featuredGallery} enableFilter={false} columns={3} />
        </div>
      </section>

      {/* 6. Customer Trust Section */}
      <section className="border-t border-white/10 bg-[#0b0c0e] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 border border-white/10 bg-[#121418] p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Google Rating</span>
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-6xl font-bold text-[#f5f3ee] sm:text-7xl">
                  {BUSINESS.rating.score}
                </span>
                <span className="font-mono text-lg text-[#9ea4b0]">/ {BUSINESS.rating.outOf}</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5" aria-label="4.4 out of 5 stars">
                {[1, 2, 3, 4].map((n) => (
                  <Star key={n} className="h-5 w-5 fill-[#d9822b] text-[#d9822b]" />
                ))}
                <Star className="h-5 w-5 fill-[#d9822b]/45 text-[#d9822b]" />
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#b8bec9]">
                Based on {BUSINESS.rating.reviewCount} {BUSINESS.rating.source} Reviews
              </p>
            </div>

            <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h2 className="font-display text-3xl font-bold uppercase text-[#f5f3ee]">
                Built On Direct, Local Trust In Jagtial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">
                Customers visit Abbu Rexine Work And Auto Consultant for practical two-wheeler
                assistance and rexine craftsmanship without unnecessary complexity. We display only
                our verified {BUSINESS.rating.score}/{BUSINESS.rating.outOf} Google rating across{' '}
                {BUSINESS.rating.reviewCount} reviews—never fabricated quotes or unverified claims.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.maps.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#181b21] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] hover:border-[#d9822b]"
                >
                  <span>View Location Listing</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#d9822b]" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#d9822b] px-2 py-2.5 hover:text-[#e89b48]"
                >
                  <span>Enquire Directly</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. Location Section */}
      <LocationSection />

      {/* 8. Final CTA */}
      <FinalCta />
    </>
  );
}
