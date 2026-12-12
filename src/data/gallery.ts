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
    title: 'Classic Indian Roadster & Dual Stitched Saddle',
    category: 'Two-Wheelers',
    caption: 'Illustrative Indian motorcycle profile — ready to swap with verified shop stock.',
    isIllustrative: true,
    image: MEDIA.heroMotorcycle,
    alt: 'Matte black Indian classic 350cc motorcycle with contrast-stitched dual seat',
    aspect: 'wide',
  },
  {
    id: 'gal-2',
    title: 'Diamond & Ribbed Rexine Craft Detail',
    category: 'Rexine Work',
    caption: 'Illustrative macro study of diamond-quilted and ribbed rexine seat stitching.',
    isIllustrative: true,
    image: MEDIA.rexineCraft,
    alt: 'Macro view of black and tan stitched rexine motorcycle seat upholstery',
    aspect: 'square',
  },
  {
    id: 'gal-3',
    title: 'Indian Cruiser With Gold-Pinstripe Finish',
    category: 'Automotive',
    caption: 'Illustrative Indian roadster profile in dark architectural bay lighting.',
    isIllustrative: true,
    image: MEDIA.twoWheelerShowroom,
    alt: 'Black and gold pinstripe Indian 350cc motorcycle parked in indoor bay',
    aspect: 'wide',
  },
  {
    id: 'gal-4',
    title: 'Auto Consulting & Inspection Detail',
    category: 'Automotive',
    caption: 'Illustrative consultation detail featuring analog gauge, leather grip, and brass key.',
    isIllustrative: true,
    image: MEDIA.autoConsulting,
    alt: 'Classic motorcycle analog speedometer and brass key on dark slate workbench',
    aspect: 'square',
  },
  {
    id: 'gal-5',
    title: 'Everyday Indian Gearless Scooter',
    category: 'Two-Wheelers',
    caption: 'Illustrative scooter profile representing daily-commute two-wheeler enquiries.',
    isIllustrative: true,
    image: MEDIA.scooterProfile,
    alt: 'Champagne metallic gearless scooter with black stitched rexine seat',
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
    title: 'Ribbed Black Rexine Seat & Side Detail',
    category: 'Two-Wheelers',
    caption: 'Illustrative close-up of classic Indian motorcycle ribbed rexine saddle and frame.',
    isIllustrative: true,
    image: MEDIA.motorcycleRearSeat,
    alt: 'Close-up of Indian 350cc motorcycle ribbed black rexine seat and gold-pinstripe panel',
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
  {
    id: 'gal-9',
    title: 'Indian Commuter Motorcycle Profile',
    category: 'Two-Wheelers',
    caption: 'Illustrative Indian daily commuter motorcycle representing everyday buying and selling enquiries.',
    isIllustrative: true,
    image: MEDIA.indianCommuter,
    alt: 'Black Indian commuter motorcycle parked outdoors with long textured seat',
    aspect: 'square',
  },
];
