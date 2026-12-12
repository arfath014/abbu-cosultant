export interface BusinessHoursRow {
  days: string;
  hours: string;
  isOpen: boolean;
}

export const BUSINESS = {
  name: 'Abbu Rexine Work And Auto Consultant',
  shortName: 'Abbu Auto Consultant',
  monogram: 'AR',
  tagline: 'Two-Wheeler Sales, Purchase, Auto Consulting & Rexine Craft in Jagtial',
  phoneDisplay: '+91 98667 72118',
  phoneHref: 'tel:+919866772118',
  whatsappNumber: '919866772118',
  address: {
    street: 'Yawar Road, Balaji Nagar / Puranipet',
    houseNo: 'H. No. 1-1-182',
    landmark: 'Opp. Balaji Theater',
    city: 'Jagtial',
    state: 'Telangana',
    postalCode: '505327',
    country: 'India',
    full: 'Yawar Road, Balaji Nagar / Puranipet, H. No. 1-1-182, Opp. Balaji Theater, Jagtial, Telangana – 505327, India',
    short: 'H. No. 1-1-182, Opp. Balaji Theater, Yawar Road, Jagtial, Telangana 505327',
  },
  hours: [
    { days: 'Monday – Saturday', hours: '9:00 AM – 8:30 PM', isOpen: true },
    { days: 'Sunday', hours: 'Closed', isOpen: false },
  ] as BusinessHoursRow[],
  rating: {
    score: '4.4',
    outOf: '5',
    reviewCount: 5,
    source: 'Google',
  },
  maps: {
    directionsUrl:
      'https://www.google.com/maps/search/?api=1&query=Abbu+Rexine+Work+And+Auto+Consultant+H.+No.+1-1-182+Opp.+Balaji+Theater+Yawar+Road+Jagtial+Telangana+505327',
    embedUrl:
      'https://maps.google.com/maps?q=Balaji+Theater,+Yawar+Road,+Balaji+Nagar,+Jagtial,+Telangana+505327&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  /**
   * Editable business profile placeholders:
   * Replace these fields once confirmed by the business owner.
   * Never display fabricated personal names, founding dates, or awards.
   */
  editableProfile: {
    ownerNotePlaceholder:
      'Additional shop history and owner introduction details will be added here directly from business records.',
    shopPhotosReady: false,
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
