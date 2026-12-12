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

      {/* 1. Hero Section */}
      <Hero
        eyebrow="Jagtial, Telangana • Opp. Balaji Theater"
        title="Abbu Rexine Work & Auto Consultant"
        subtitle="Two-wheeler sales & purchase assistance, practical auto consulting, and quality rexine workmanship on Yawar Road, Jagtial — built around direct communication and dependable local service."
        image={MEDIA.heroMotorcycle}
        imageAlt="Classic Indian 350cc motorcycle with contrast-stitched dual rexine seat"
        primaryCta={{ label: 'Contact Us', to: '/contact' }}
        secondaryCta={{ label: 'Explore Our Services', to: '/services' }}
        whatsappMessage="Hello Abbu Rexine Work And Auto Consultant, I visited your website and would like to make an enquiry."
      />

      {/* Quick Telemetry Strip */}
      <section className="border-b border-[#343A40] bg-[#131C25]">
        <div className="mx-auto grid max-w-7xl divide-y divide-[#343A40] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="flex items-center gap-3.5 px-6 py-4">
            <MapPin className="h-5 w-5 shrink-0 text-[#B69A6A]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#97A0AA]">Location</div>
              <div className="font-semibold text-[#F2EFE8]">
                {BUSINESS.address.landmark}, {BUSINESS.address.street}
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 px-6 py-4">
            <Clock className="h-5 w-5 shrink-0 text-[#B69A6A]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#97A0AA]">Working Hours</div>
              <div className="font-semibold text-[#F2EFE8]">Mon – Sat: 9:00 AM – 8:30 PM</div>
            </div>
          </div>
          <div className="flex items-center gap-3.5 px-6 py-4">
            <Star className="h-5 w-5 shrink-0 fill-[#B69A6A] text-[#B69A6A]" />
            <div className="text-xs">
              <div className="font-mono uppercase tracking-wider text-[#97A0AA]">Google Rating</div>
              <div className="font-semibold text-[#F2EFE8]">
                {BUSINESS.rating.score}/{BUSINESS.rating.outOf} ({BUSINESS.rating.reviewCount}{' '}
                reviews)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Introduction */}
      <section className="bg-[#17212B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="About The Business"
                title="Three Focused Services Under One Jagtial Roof"
                description="Also known locally as Abbu Auto Consultant, our shop on Yawar Road brings together two-wheeler sales & purchase assistance, auto consulting, and rexine work."
              />
              <p className="mt-5 text-sm leading-relaxed text-[#C2C7CE] sm:text-base">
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
                    className="border border-[#343A40] bg-[#1D2936] p-3.5"
                  >
                    <span className="font-mono text-xs text-[#B69A6A]">{act.num}</span>
                    <div className="mt-1 text-xs font-semibold uppercase tracking-wide text-[#F2EFE8]">
                      {act.label}
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <Link
                  to="/about"
                  className="group inline-flex items-center gap-2.5 border border-[#B69A6A]/65 bg-[#1D2936] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#F2EFE8] transition-colors hover:bg-[#B69A6A] hover:text-[#17212B]"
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
              <div className="relative overflow-hidden border border-[#343A40] bg-[#1D2936] p-2">
                <img
                  src={MEDIA.motorcycleRearSeat}
                  alt="Indian 350cc motorcycle with ribbed black rexine seat and gold pinstripe detail"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="mt-2 flex items-center justify-between border-t border-[#343A40] px-3 py-2 font-mono text-[11px] text-[#A5AEB8]">
                  <span>ABBU REXINE WORK &amp; AUTO CONSULTANT</span>
                  <span className="text-[#B69A6A]">JAGTIAL • 505327</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. Our Services */}
      <section className="border-t border-[#343A40] bg-[#131C25] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Core Offerings"
              title="Our Services"
              description="Dedicated local support across two-wheeler buying and selling, consulting, and rexine craft."
            />
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.18em] text-[#B69A6A] hover:text-[#C8AF82]"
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
      <section className="border-t border-[#343A40] bg-[#17212B] py-16 lg:py-24">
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
                  className="border border-[#343A40] bg-[#1D2936] p-6 transition-colors hover:border-[#B69A6A]/60"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-10 w-10 items-center justify-center border border-[#B69A6A]/40 bg-[#17212B] text-[#B69A6A]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-mono text-xs text-[#97A0AA]">{item.code}</span>
                  </div>
                  <h3 className="mt-5 font-display text-xl font-semibold uppercase tracking-wide text-[#F2EFE8]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#C2C7CE]">{item.text}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. Featured Gallery */}
      <section className="border-t border-[#343A40] bg-[#131C25] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <SectionHeader
              eyebrow="Visual Showcase"
              title="Featured Gallery"
              description="Click any visual to inspect it in full detail. Illustrative Indian two-wheeler & rexine craft imagery is clearly marked and ready for verified shop photography."
            />
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 border border-[#343A40] bg-[#1D2936] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2EFE8] hover:border-[#B69A6A]"
            >
              <span>Full Gallery</span>
              <ArrowRight className="h-4 w-4 text-[#B69A6A]" />
            </Link>
          </div>

          <Gallery items={featuredGallery} enableFilter={false} columns={3} />
        </div>
      </section>

      {/* 6. Customer Trust Section */}
      <section className="border-t border-[#343A40] bg-[#17212B] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-8 border border-[#343A40] bg-[#1D2936] p-8 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B69A6A]">
                <ShieldCheck className="h-4 w-4" />
                <span>Verified Google Rating</span>
              </div>
              <div className="mt-4 flex items-baseline gap-3">
                <span className="font-display text-6xl font-bold text-[#F2EFE8] sm:text-7xl">
                  {BUSINESS.rating.score}
                </span>
                <span className="font-mono text-lg text-[#A5AEB8]">/ {BUSINESS.rating.outOf}</span>
              </div>
              <div className="mt-2 flex items-center gap-1.5" aria-label="4.4 out of 5 stars">
                {[1, 2, 3, 4].map((n) => (
                  <Star key={n} className="h-5 w-5 fill-[#B69A6A] text-[#B69A6A]" />
                ))}
                <Star className="h-5 w-5 fill-[#B69A6A]/45 text-[#B69A6A]" />
              </div>
              <p className="mt-3 font-mono text-xs uppercase tracking-wider text-[#C2C7CE]">
                Based on {BUSINESS.rating.reviewCount} {BUSINESS.rating.source} Reviews
              </p>
            </div>

            <div className="border-t border-[#343A40] pt-6 lg:col-span-7 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-10">
              <h2 className="font-display text-3xl font-semibold uppercase text-[#F2EFE8]">
                Built On Direct, Local Trust In Jagtial
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#C2C7CE] sm:text-base">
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
                  className="inline-flex items-center gap-2 border border-[#343A40] bg-[#17212B] px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#F2EFE8] hover:border-[#B69A6A]"
                >
                  <span>View Location Listing</span>
                  <ArrowRight className="h-3.5 w-3.5 text-[#B69A6A]" />
                </a>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 px-2 py-2.5 text-xs font-bold uppercase tracking-wider text-[#B69A6A] hover:text-[#C8AF82]"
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
