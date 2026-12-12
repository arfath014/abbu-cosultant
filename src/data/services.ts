import { MEDIA } from './assets';

export interface ServiceItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  route: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  enquiryTopics: string[];
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'two-wheeler-sales',
    index: '01',
    title: 'Two-Wheeler Sales & Purchase',
    shortTitle: 'Sales & Purchase',
    route: '/two-wheelers',
    summary:
      'Direct assistance for buyers and sellers exploring motorcycles and scooters in Jagtial, with clear availability and pricing enquiries.',
    description:
      'Whether you are planning to purchase a dependable daily commuter two-wheeler or looking to sell your existing motorcycle or scooter, we assist you through the enquiry, evaluation, and matching process.',
    image: MEDIA.indianCommuter,
    imageAlt: 'Classic Indian commuter motorcycle representing everyday two-wheeler sales and purchase enquiries',
    enquiryTopics: [
      'Current two-wheeler availability & pricing enquiries',
      'Assistance when selling your motorcycle or scooter',
      'Matching riders with suitable commuter or family two-wheelers',
      'Direct on-site discussion at Opp. Balaji Theater, Yawar Road',
    ],
    whatsappMessage:
      'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire about Two-Wheeler Sales & Purchase.',
  },
  {
    id: 'auto-consulting',
    index: '02',
    title: 'Auto Consulting',
    shortTitle: 'Auto Consulting',
    route: '/services#auto-consulting',
    summary:
      'Practical guidance for two-wheeler buying and selling decisions so customers can evaluate options with clarity.',
    description:
      'Making the right decision when buying or selling a two-wheeler takes straightforward local market guidance. We help customers compare options, understand realistic pricing expectations, and prepare for a smooth transaction.',
    image: MEDIA.autoConsulting,
    imageAlt: 'Motorcycle instrument cluster and key on a dark workbench representing auto consulting',
    enquiryTopics: [
      'Consultation before buying a used or next two-wheeler',
      'Guidance when preparing to sell a two-wheeler',
      'Understanding local market pricing & vehicle options',
      'In-person guidance during business hours (Mon – Sat)',
    ],
    whatsappMessage:
      'Hello Abbu Rexine Work And Auto Consultant, I would like to book or ask about Auto Consulting.',
  },
  {
    id: 'rexine-work',
    index: '03',
    title: 'Rexine Work',
    shortTitle: 'Rexine Work',
    route: '/rexine-work',
    summary:
      'Dedicated rexine work and finishing with clean stitching, durable material selection, and attention to everyday riding comfort.',
    description:
      'From neat seat upholstery and protective rexine finishes to custom-fitted covers, our rexine work focuses on clean seams, practical durability, and tidy craftsmanship tailored for daily use.',
    image: MEDIA.rexineCraft,
    imageAlt: 'Macro detail of diamond and ribbed stitched automotive rexine upholstery',
    enquiryTopics: [
      'Two-wheeler rexine seat work & cover fitting enquiries',
      'Material, colour & stitch pattern options available in-shop',
      'Careful finishing & tidy edge alignment',
      'In-shop inspection at H. No. 1-1-182, Yawar Road, Jagtial',
    ],
    whatsappMessage:
      'Hello Abbu Rexine Work And Auto Consultant, I would like to enquire about Rexine Work.',
  },
];

export interface VehicleShowcaseSlot {
  id: string;
  slotCode: string;
  category: 'Motorcycle' | 'Scooter' | 'Editable Slot';
  title: string;
  statusLabel: string;
  description: string;
  image: string;
  imageAlt: string;
  editableFields: {
    label: string;
    placeholder: string;
  }[];
  whatsappPrompt: string;
}

/**
 * Editable Vehicle Showcase Structure:
 * Intentionally avoids fabricating imaginary vehicles as confirmed live stock.
 * Replace or populate items here when real inventory photos, models, and prices are ready.
 */
export const VEHICLE_SHOWCASE_SLOTS: VehicleShowcaseSlot[] = [
  {
    id: 'slot-commuter-bike',
    slotCode: 'SLOT 01 • MOTORCYCLE',
    category: 'Motorcycle',
    title: 'Commuter & Daily-Ride Motorcycles',
    statusLabel: 'Enquire for Current Availability',
    description:
      'Editable inventory showcase slot for commuter and street motorcycles. Call or WhatsApp directly to check which motorcycles are currently available for inspection at our Jagtial location.',
    image: MEDIA.twoWheelerShowroom,
    imageAlt: 'Indian classic roadster motorcycle with sculpted seat parked in bay (illustrative visual)',
    editableFields: [
      { label: 'Model / Variant', placeholder: 'Update with confirmed model' },
      { label: 'Year / Condition', placeholder: 'To be confirmed on enquiry' },
      { label: 'Asking Price', placeholder: 'Call or WhatsApp for quote' },
    ],
    whatsappPrompt:
      'Hello Abbu Auto Consultant, please share details of any commuter motorcycles currently available.',
  },
  {
    id: 'slot-urban-scooter',
    slotCode: 'SLOT 02 • SCOOTER',
    category: 'Scooter',
    title: 'Gearless & Family Scooters',
    statusLabel: 'Enquire for Current Availability',
    description:
      'Editable showcase slot for automatic and family scooters. Reach out via WhatsApp or visit Yawar Road to ask about current scooter options and pricing.',
    image: MEDIA.scooterProfile,
    imageAlt: 'Illustrative urban scooter studio photograph for editable showcase slot',
    editableFields: [
      { label: 'Model / Variant', placeholder: 'Update with confirmed model' },
      { label: 'Year / Condition', placeholder: 'To be confirmed on enquiry' },
      { label: 'Asking Price', placeholder: 'Call or WhatsApp for quote' },
    ],
    whatsappPrompt:
      'Hello Abbu Auto Consultant, please share details of any scooters currently available.',
  },
  {
    id: 'slot-custom-rexine-finished',
    slotCode: 'SLOT 03 • READY TO INSPECT',
    category: 'Editable Slot',
    title: 'Featured Two-Wheeler Listing Slot',
    statusLabel: 'Placeholder Ready for Shop Photo',
    description:
      'Structured template slot reserved for verified vehicles added by the business. Designed so real vehicle photos, registration details, and pricing can be dropped in cleanly.',
    image: MEDIA.motorcycleRearSeat,
    imageAlt: 'Illustrative rear angle of street motorcycle with ribbed black rexine seat',
    editableFields: [
      { label: 'Model / Variant', placeholder: 'Add actual vehicle name here' },
      { label: 'Inspection Notes', placeholder: 'Add verified inspection note' },
      { label: 'Contact', placeholder: '+91 9177586737' },
    ],
    whatsappPrompt:
      'Hello Abbu Auto Consultant, I would like to check available two-wheelers at your shop.',
  },
];
