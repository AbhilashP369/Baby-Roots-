export interface BranchInfo {
  id: 'talap' | 'onden-paramp';
  name: string;
  roleLabel: string;
  address: string;
  phone: string;
  phoneHref: string;
  secondaryPhone: string;
  secondaryPhoneHref: string;
  hours: string;
  mapsUrl: string;
}

export interface SocialLink {
  id: 'instagram' | 'facebook';
  label: string;
  url: string;
}

/**
 * Central configuration & placeholders for Baby Roots.
 * Replace every `[PLACEHOLDER...]` string before production deployment.
 */
export const SITE_CONFIG = {
  brand: {
    name: 'Baby Roots',
    tagline: 'Every child grows at their own pace.',
    heroSubtext: 'Caring for children since 2022, with a daycare from six months old.',
    closingLine:
      'Treating every child with the love of their own mother and the comfort of their own home.',
    // Uploaded Baby Roots transparent PNG logo (trimmed) stored in public/images/baby-roots-logo.png
    logoImageUrl: '/images/baby-roots-logo.png' as string | null,
    logoPlaceholderNote: 'Using uploaded transparent PNG logo at public/images/baby-roots-logo.png',
  },

  contact: {
    phone: '+91 81119 99762',
    phoneHref: 'tel:+918111999762',
    secondaryPhone: '+91 81119 99763',
    secondaryPhoneHref: 'tel:+918111999763',
    email: 'babyrootskannur@gmail.com',
    emailHref: 'mailto:babyrootskannur@gmail.com',
    whatsappNumber: '[PLACEHOLDER_NUMBER]',
    whatsappUrl: 'https://wa.me/[PLACEHOLDER_NUMBER]',
  },

  hero: {
    placeholderAssetPath: 'src/assets/hero-placeholder.jpg',
    imageAlt:
      'Children playing and learning in a warm, bright space at Baby Roots',
  },

  branches: [
    {
      id: 'talap',
      name: 'Talap, Kannur',
      roleLabel: 'First branch',
      address: 'near Govt Mixed UP School, Talap, Kannur, Keralam 670002',
      phone: '+91 81119 99762',
      phoneHref: 'tel:+918111999762',
      secondaryPhone: '+91 81119 99763',
      secondaryPhoneHref: 'tel:+918111999763',
      hours: '9:00 AM – 5:00 PM',
      mapsUrl: 'https://maps.app.goo.gl/wH2G1UZzCdeKBYid6',
    },
    {
      id: 'onden-paramp',
      name: 'Onden Paramp',
      roleLabel: 'Daycare branch',
      address: 'V9HQ+XF9, Kannothumchal, Kannur, Elayavoor, Keralam 670012',
      phone: '+91 81119 99762',
      phoneHref: 'tel:+918111999762',
      secondaryPhone: '+91 81119 99763',
      secondaryPhoneHref: 'tel:+918111999763',
      hours: '9:30 AM – 5:00 PM',
      mapsUrl: 'https://maps.app.goo.gl/guBeq9u8KfEyWF9s9',
    },
  ] satisfies BranchInfo[],

  admissions: {
    ageRequirement: 'Admits children from six months old.',
    whatToBring: [
      "Child's birth certificate (copy)",
      '2 passport-size photographs',
      'Parent/guardian ID proof',
      'Vaccination record (if available)',
    ],
  },

  socialLinks: [
    {
      id: 'instagram',
      label: 'Instagram',
      url: 'https://www.instagram.com/babyrootsdaycare?avpt=MTd4aGx6dnpwb2xndw%3D%3D&utm_source=qr',
    },
    {
      id: 'facebook',
      label: 'Facebook',
      url: 'https://www.facebook.com/share/1EkU1bywHj/?mibextid=wwXIfr',
    },
  ] satisfies SocialLink[],

  copyright: '© 2026 Baby Roots. All rights reserved.',
} as const;
