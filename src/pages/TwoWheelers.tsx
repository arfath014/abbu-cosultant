import { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, MessageCircle, ArrowUpRight, Info, ShoppingBag, Tag } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/assets';
import { VEHICLE_SHOWCASE_SLOTS } from '../data/services';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeader } from '../components/SectionHeader';
import { ContactForm } from '../components/ContactForm';
import { FinalCta } from '../components/FinalCta';

type SlotFilter = 'All' | 'Motorcycle' | 'Scooter' | 'Editable Slot';
const FILTERS: SlotFilter[] = ['All', 'Motorcycle', 'Scooter', 'Editable Slot'];

export function TwoWheelers() {
  const [filter, setFilter] = useState<SlotFilter>('All');

  const visibleSlots =
    filter === 'All'
      ? VEHICLE_SHOWCASE_SLOTS
      : VEHICLE_SHOWCASE_SLOTS.filter((slot) => slot.category === filter);

  return (
    <>
      <SeoHead
        title="Two-Wheeler Sales & Purchase in Jagtial | Abbu Auto Consultant"
        description="Looking for two-wheeler sales or purchase assistance in Jagtial? Contact Abbu Rexine Work And Auto Consultant on Yawar Road for vehicle availability, buying & selling enquiries."
        path="/two-wheelers"
      />

      <Hero
        compact
        eyebrow="Two-Wheeler Sales & Purchase • Jagtial"
        title="Buy Or Sell A Two-Wheeler With Clear Guidance"
        subtitle="Practical local assistance for buyers and sellers in Jagtial, Telangana. Reach out directly to check current motorcycle and scooter availability, pricing, or selling support."
        image={MEDIA.twoWheelerShowroom}
        imageAlt="Two-wheelers displayed in dark architectural showroom bay (illustrative visual)"
        showCallButton
        whatsappMessage="Hello Abbu Auto Consultant, I would like to enquire about buying or selling a two-wheeler."
        whatsappLabel="Enquire on WhatsApp"
      >
        <Breadcrumbs
          items={[{ label: 'Services', to: '/services' }, { label: 'Two-Wheelers' }]}
        />
      </Hero>

      {/* Buying & Selling Assistance Split */}
      <section className="bg-[#0b0c0e] py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <SectionHeader
            eyebrow="How We Assist"
            title="Buying & Selling Support"
            description="Whether you are exploring available two-wheelers or planning to sell your vehicle in Jagtial, start a direct conversation."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {/* Buying Card */}
            <div className="flex flex-col justify-between border border-white/10 bg-[#121418] p-7 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 border border-[#d9822b]/35 bg-[#0b0c0e] px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#d9822b]">
                  <ShoppingBag className="h-3.5 w-3.5" />
                  <span>For Buyers</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold uppercase text-[#f5f3ee]">
                  Looking To Buy A Two-Wheeler?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                  Share your riding requirement, preferred category (commuter bike or scooter), and
                  budget range. We help you explore available options and discuss pricing transparently.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Auto Consultant, I am interested in BUYING a two-wheeler. Please share current availability and pricing.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] hover:bg-[#e89b48]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Buying Enquiry (WhatsApp)</span>
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#181b21] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] hover:border-[#d9822b]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
                  <span>Call</span>
                </a>
              </div>
            </div>

            {/* Selling Card */}
            <div className="flex flex-col justify-between border border-white/10 bg-[#121418] p-7 sm:p-8">
              <div>
                <div className="inline-flex items-center gap-2 border border-white/20 bg-[#0b0c0e] px-3 py-1 font-mono text-xs uppercase tracking-widest text-[#f5f3ee]">
                  <Tag className="h-3.5 w-3.5 text-[#d9822b]" />
                  <span>For Sellers</span>
                </div>
                <h3 className="mt-4 font-display text-3xl font-bold uppercase text-[#f5f3ee]">
                  Planning To Sell Your Two-Wheeler?
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                  Send us your two-wheeler details or visit our shop opposite Balaji Theater, Yawar
                  Road for an in-person discussion on selling assistance and consultation.
                </p>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Auto Consultant, I am interested in SELLING my two-wheeler. Please guide me on the next steps.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366]/50 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  <span>Selling Enquiry (WhatsApp)</span>
                </a>
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 border border-white/15 bg-[#181b21] px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#f5f3ee] hover:border-[#d9822b]"
                >
                  <Phone className="h-3.5 w-3.5 text-[#d9822b]" />
                  <span>Call</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Editable Available Vehicle Showcase Structure */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <SectionHeader
              eyebrow="Vehicle Showcase"
              title="Available Vehicle Showcase Slots"
              description="Structured to display confirmed shop inventory cleanly. Because live stock changes in person, these slots are structured placeholders—we never list imaginary bikes as confirmed stock."
            />

            <div className="flex flex-wrap gap-2">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`border px-3.5 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    filter === cat
                      ? 'border-[#d9822b] bg-[#d9822b] font-bold text-[#0b0c0e]'
                      : 'border-white/15 bg-[#121418] text-[#9ea4b0] hover:text-[#f5f3ee]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 border border-[#d9822b]/30 bg-[#16130f] p-4 text-xs leading-relaxed text-[#e5cfb6]">
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
            <span>
              <strong>Availability Notice:</strong> Because two-wheeler availability changes daily
              at our Jagtial shop, the cards below use illustrative photography and structured enquiry
              slots rather than unverified stock claims. Call or WhatsApp{' '}
              <strong className="font-mono text-[#f5f3ee]">{BUSINESS.phoneDisplay}</strong> for
              today&apos;s current vehicles and pricing.
            </span>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {visibleSlots.map((slot, idx) => (
              <motion.article
                key={slot.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="flex flex-col border border-white/10 bg-[#121418]"
              >
                <div className="relative aspect-[4/3] overflow-hidden border-b border-white/10 bg-[#0b0c0e]">
                  <img
                    src={slot.image}
                    alt={slot.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <span className="absolute top-3 left-3 border border-white/15 bg-[#0b0c0e]/90 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-[#d9822b]">
                    {slot.slotCode}
                  </span>
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                    {slot.statusLabel}
                  </span>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                    {slot.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#9ea4b0]">
                    {slot.description}
                  </p>

                  <dl className="mt-5 space-y-2 border-t border-white/10 pt-4 text-xs">
                    {slot.editableFields.map((field) => (
                      <div key={field.label} className="flex items-center justify-between gap-2">
                        <dt className="font-mono uppercase text-[#6f7682]">{field.label}</dt>
                        <dd className="text-right text-[#d5dae2]">{field.placeholder}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 pt-2">
                    <a
                      href={buildWhatsAppUrl(slot.whatsappPrompt)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 border border-[#25d366]/45 bg-[#122019] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] transition-colors hover:border-[#25d366] hover:bg-[#193024]"
                    >
                      <MessageCircle className="h-4 w-4 text-[#25d366]" />
                      <span>Check Availability on WhatsApp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Vehicle Enquiry Form Section */}
      <section className="border-t border-white/10 bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
              Vehicle Enquiry
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#f5f3ee]">
              Ask About A Two-Wheeler
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#9ea4b0]">
              Share what you are looking to buy or sell, and your message will open directly in
              WhatsApp for a quick reply from {BUSINESS.shortName}.
            </p>
          </div>
          <ContactForm defaultService="Two-Wheeler Sales & Purchase" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
