import { MEDIA } from './assets';

export type GalleryCategory = 'All' | 'Two-Wheelers' | 'Rexine Work' | 'Automotive';

export interface GalleryItem {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, 'All'>;
  caption: string;
  isIllustrative: boolean;
  image: string;
  alt: string;
  aspect?: 'wide' | 'square' | 'tall';
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Street Motorcycle Profile & Stitched Saddle',
    category: 'Two-Wheelers',
    caption: 'Illustrative automotive photography — clean replacement slot for verified shop vehicles.',
    isIllustrative: true,
    image: MEDIA.heroMotorcycle,
    alt: 'Dark metallic street motorcycle with stitched black rexine seat under warm rim light',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Diamond & Ribbed Rexine Craft Detail',
    category: 'Rexine Work',
    caption: 'Illustrative macro study of diamond-quilted and ribbed rexine stitching.',
    isIllustrative: true,
    image: MEDIA.rexineCraft,
    alt: 'Macro view of black and tan stitched rexine motorcycle seat upholstery',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'Two-Wheeler Display & Inspection Bay',
    category: 'Automotive',
    caption: 'Illustrative showroom & bay visual — easy to swap with real Jagtial shop photographs.',
    isIllustrative: true,
    image: MEDIA.twoWheelerShowroom,
    alt: 'Clean two-wheeler display bay with commuter motorcycles and scooter',
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Auto Consulting & Handover Detail',
    category: 'Automotive',
    caption: 'Illustrative consultation detail highlighting two-wheeler readiness and clarity.',
    isIllustrative: true,
    image: MEDIA.autoConsulting,
    alt: 'Motorcycle key beside instrument cluster on dark slate workbench',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Urban Scooter Silhouette',
    category: 'Two-Wheelers',
    caption: 'Illustrative scooter profile representing daily-commute two-wheeler enquiries.',
    isIllustrative: true,
    image: MEDIA.scooterProfile,
    alt: 'Matte charcoal-silver urban scooter side profile with stitched black seat',
    aspect: 'square',
  },
  {
    id: 'gal-6',
    title: 'Rexine Seat Covers & Swatch Bench',
    category: 'Rexine Work',
    caption: 'Illustrative showcase of finished rexine seat covers and material swatches.',
    isIllustrative: true,
    image: MEDIA.rexineDetailBench,
    alt: 'Finished diamond and ribbed rexine seat covers with swatches on workbench',
    aspect: 'wide',
  },
  {
    id: 'gal-7',
    title: 'Sculpted Ribbed Seat & Rear Cowl',
    category: 'Two-Wheelers',
    caption: 'Illustrative rear three-quarter angle highlighting seat contour and finish.',
    isIllustrative: true,
    image: MEDIA.motorcycleRearSeat,
    alt: 'Three-quarter rear angle of street motorcycle showing ribbed black rexine seat',
    aspect: 'square',
  },
  {
    id: 'gal-8',
    title: 'Double-Stitched Rexine Material Rolls',
    category: 'Rexine Work',
    caption: 'Illustrative close-up of heavy-duty automotive rexine texture and seam lines.',
    isIllustrative: true,
    image: MEDIA.upholsteryTexture,
    alt: 'Matte charcoal and saddle-brown automotive rexine rolls and double-stitched seam',
    aspect: 'square',
  },
];
