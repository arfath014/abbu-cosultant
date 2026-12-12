import { Camera } from 'lucide-react';
import { MEDIA } from '../data/assets';
import { GALLERY_ITEMS } from '../data/gallery';
import { SeoHead } from '../components/SeoHead';
import { Hero } from '../components/Hero';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { Gallery } from '../components/Gallery';
import { FinalCta } from '../components/FinalCta';

export function GalleryPage() {
  return (
    <>
      <SeoHead
        title="Gallery | Abbu Rexine Work And Auto Consultant, Jagtial"
        description="Browse Indian two-wheeler, automotive, and rexine work photography in our interactive gallery. Abbu Rexine Work And Auto Consultant, Jagtial."
        path="/gallery"
      />

      <Hero
        compact
        eyebrow="Visual Archive"
        title="Automotive & Rexine Gallery"
        subtitle="Explore Indian two-wheeler profiles, automotive detailing, and rexine workmanship imagery. Filter by category and click any frame for an interactive lightbox view."
        image={MEDIA.scooterProfile}
        imageAlt="Champagne metallic gearless scooter with black stitched rexine seat"
        showCallButton
      >
        <Breadcrumbs items={[{ label: 'Gallery' }]} />
      </Hero>

      <section className="bg-[#17212B] py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#343A40] bg-[#1D2936] px-5 py-4 text-xs text-[#C2C7CE]">
            <div className="flex items-center gap-3">
              <Camera className="h-4 w-4 shrink-0 text-[#B69A6A]" />
              <span>
                Visuals below showcase illustrative Indian two-wheeler, automotive, and rexine craft
                photography. Click any frame to inspect it in full detail, or contact us directly
                for current in-shop work and vehicle availability.
              </span>
            </div>
          </div>

          <Gallery items={GALLERY_ITEMS} enableFilter columns={3} />
        </div>
      </section>

      <FinalCta />
    </>
  );
}
