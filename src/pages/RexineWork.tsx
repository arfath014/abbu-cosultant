import { useState } from 'react';
import { Phone, MessageCircle, Layers, CheckCircle2, Edit3 } from 'lucide-react';
import { BUSINESS, buildWhatsAppUrl } from '../data/business';
import { MEDIA } from '../data/assets';
import { GALLERY_ITEMS } from '../data/gallery';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SectionHeader } from '../components/SectionHeader';
import { Gallery } from '../components/Gallery';
import { ContactForm } from '../components/ContactForm';
import { FinalCta } from '../components/FinalCta';

export function RexineWork() {
  const [comparisonView, setComparisonView] = useState<'before' | 'after'>('after');
  const rexineGallery = GALLERY_ITEMS.filter((item) => item.category === 'Rexine Work');

  return (
    <>
      <SeoHead
        title="Rexine Work in Jagtial | Abbu Rexine Work And Auto Consultant"
        description="Dedicated rexine work and seat upholstery craftsmanship in Jagtial at Abbu Rexine Work And Auto Consultant, Opp. Balaji Theater, Yawar Road."
        path="/rexine-work"
      />

      <Hero
        compact
        eyebrow="Craft & Upholstery • Jagtial"
        title="Precision Rexine Work & Seat Craft"
        subtitle="Dedicated rexine work at Abbu Rexine Work And Auto Consultant — combining neat stitching, tailored fitment, and durable finishing for everyday riders in Jagtial."
        image={MEDIA.rexineCraft}
        imageAlt="Close-up of diamond-quilted and ribbed black and tan rexine motorcycle seat"
        showCallButton
        whatsappMessage="Hello Abbu Rexine Work And Auto Consultant, I would like to enquire about Rexine Work."
        whatsappLabel="Enquire for Rexine Work"
      >
        <Breadcrumbs
          items={[{ label: 'Services', to: '/services' }, { label: 'Rexine Work' }]}
        />
      </Hero>

      {/* Introduction to Rexine Services */}
      <section className="bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <SectionHeader
                eyebrow="Craftsmanship Overview"
                title="Tidy Stitching, Everyday Durability"
                description="Rexine work requires attention to contour, tension, and seam alignment so the finished seat looks sharp and handles daily riding comfortably."
              />
              <p className="mt-4 text-sm leading-relaxed text-[#9ea4b0] sm:text-base">
                Visit our shop opposite Balaji Theater on Yawar Road to view available rexine
                textures, discuss your two-wheeler seat or rexine work requirement in person, and
                get direct pricing guidance.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[#c6ccd6]">
                {[
                  'Clean seam lines and neat edge finishing',
                  'In-shop material selection and fitment consultation',
                  'Practical guidance tailored to your daily riding needs',
                  'Direct pricing and turnaround discussion at the shop',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#d9822b]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BUSINESS.phoneHref}
                  className="inline-flex items-center gap-2 bg-[#d9822b] px-5 py-3 text-xs font-bold uppercase tracking-[0.14em] text-[#0b0c0e] hover:bg-[#e89b48]"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>Call {BUSINESS.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    'Hello Abbu Rexine Work And Auto Consultant, I want to enquire about Rexine Work for my vehicle.'
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-[#25d366]/45 bg-[#122019] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#f5f3ee] hover:border-[#25d366]"
                >
                  <MessageCircle className="h-4 w-4 text-[#25d366]" />
                  <span>WhatsApp Enquiry</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="border border-white/10 bg-[#121418] p-2">
                <img
                  src={MEDIA.upholsteryTexture}
                  alt="Matte charcoal and saddle-brown automotive rexine rolls and double-stitched seam (illustrative visual)"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="px-3 py-2.5 font-mono text-[11px] uppercase tracking-wider text-[#9ea4b0]">
                  Illustrative rexine material &amp; seam detail — ready for shop photo swap
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Showcase Gallery */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-10">
            <SectionHeader
              eyebrow="Workmanship Visuals"
              title="Rexine Work Showcase"
              description="Click any image to view details in the lightbox. These illustrative craft photographs can be replaced directly with actual finished shop work."
            />
          </div>
          <Gallery items={rexineGallery} enableFilter={false} columns={3} />
        </div>
      </section>

      {/* Before & After Comparison Slot (Honest Editable Structure) */}
      <section className="border-t border-white/10 bg-[#0b0c0e] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 border border-white/10 bg-[#121418] p-6 sm:p-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 border border-[#d9822b]/35 bg-[#0b0c0e] px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-[#d9822b]">
                <Edit3 className="h-3.5 w-3.5" />
                <span>Before &amp; After Slot</span>
              </div>
              <h2 className="mt-4 font-display text-3xl font-bold uppercase text-[#f5f3ee] sm:text-4xl">
                Before &amp; After Work Comparison
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#9ea4b0]">
                When actual before-and-after photographs from the Jagtial workshop are supplied,
                this interactive comparison block lets customers toggle directly between original
                condition and finished rexine work.
              </p>

              <div className="mt-6 inline-flex border border-white/15 bg-[#0b0c0e] p-1">
                <button
                  type="button"
                  onClick={() => setComparisonView('before')}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    comparisonView === 'before'
                      ? 'bg-[#d9822b] font-bold text-[#0b0c0e]'
                      : 'text-[#9ea4b0] hover:text-[#f5f3ee]'
                  }`}
                >
                  Before (Slot)
                </button>
                <button
                  type="button"
                  onClick={() => setComparisonView('after')}
                  className={`px-4 py-2 font-mono text-xs uppercase tracking-wider transition-colors ${
                    comparisonView === 'after'
                      ? 'bg-[#d9822b] font-bold text-[#0b0c0e]'
                      : 'text-[#9ea4b0] hover:text-[#f5f3ee]'
                  }`}
                >
                  After (Finish)
                </button>
              </div>
            </div>

            <div className="lg:col-span-7">
              {comparisonView === 'before' ? (
                <div className="flex aspect-[16/10] flex-col items-center justify-center border border-dashed border-white/20 bg-[#0b0c0e] p-8 text-center">
                  <Layers className="h-10 w-10 text-[#d9822b]/70" />
                  <h3 className="mt-4 font-display text-2xl font-bold uppercase text-[#f5f3ee]">
                    Awaiting Supplied &ldquo;Before&rdquo; Photograph
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-relaxed text-[#9ea4b0]">
                    This slot is intentionally kept honest until an authentic pre-work photograph
                    is provided by Abbu Rexine Work And Auto Consultant.
                  </p>
                </div>
              ) : (
                <div className="relative aspect-[16/10] overflow-hidden border border-white/10 bg-[#0b0c0e]">
                  <img
                    src={MEDIA.rexineDetailBench}
                    alt="Illustrative finished rexine seat covers on workbench"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute bottom-3 left-3 border border-white/15 bg-[#0b0c0e]/90 px-3 py-1.5 font-mono text-[11px] text-[#d9822b]">
                    Illustrative Finished Preview — Replace with Verified After Photo
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Rexine Service Enquiry */}
      <section className="border-t border-white/10 bg-[#0e1014] py-16 lg:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="mb-8 text-center">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#d9822b]">
              Service Enquiry
            </span>
            <h2 className="mt-2 font-display text-4xl font-bold uppercase text-[#f5f3ee]">
              Enquire About Rexine Work
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm text-[#9ea4b0]">
              Send your vehicle type or rexine work question directly via WhatsApp, or call{' '}
              {BUSINESS.phoneDisplay} during working hours.
            </p>
          </div>
          <ContactForm defaultService="Rexine Work" />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
