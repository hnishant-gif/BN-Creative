export const STUDIO_INFO = {
  name: 'BN Creative',
  tagline: 'We Create Your Imagination',
  established: '4 July 2014',
  city: 'Surat',
  region: 'Gujarat',
  country: 'India',
  fullLocation: 'Surat, Gujarat, India',
  logoSrc: '/assets/aistudio/BN_Creatives_7f028585.png',
  logoAlt: 'BN Creative studio logo in orange and white',
} as const;

/**
 * Editable Contact & Social Profile Configuration.
 *
 * Replace any placeholder or empty value with your real studio contact details.
 * Any contact or social link left blank (or containing a REPLACE_ placeholder)
 * is automatically hidden across the website so visitors never hit dead links.
 */
export const CONTACT_CONFIG = {
  // Format: Country code + number with digits only, e.g. '919825012345'
  // Leave as '' or 'REPLACE_WITH_WHATSAPP_NUMBER' to open WhatsApp with the prefilled message directly.
  whatsappNumber: 'REPLACE_WITH_WHATSAPP_NUMBER',
  whatsappPrefillMessage: 'Hi BN Creative, I’d like to discuss a project.',

  // Example: 'hello@bncreative.in'
  email: 'REPLACE_WITH_STUDIO_EMAIL',

  // Example: '+91 98250 12345'
  phoneDisplay: 'REPLACE_WITH_PHONE_NUMBER',

  // Example: 'https://instagram.com/bncreative.surat'
  socialLinks: [
    { label: 'Instagram', url: 'REPLACE_WITH_INSTAGRAM_URL' },
    { label: 'Behance', url: 'REPLACE_WITH_BEHANCE_URL' },
    { label: 'LinkedIn', url: 'REPLACE_WITH_LINKEDIN_URL' },
    { label: 'Facebook', url: 'REPLACE_WITH_FACEBOOK_URL' },
  ],
} as const;

export const SITE_MODE = {
  /**
   * When VITE_LIVE_MODE="true", incomplete portfolio entries without real cover images
   * are automatically hidden from the site.
   */
  hideIncompleteProjects: import.meta.env.VITE_LIVE_MODE === 'true',
} as const;

function isConfiguredText(value: string): boolean {
  const trimmed = value.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('REPLACE_WITH_')) return false;
  return true;
}

export function getConfiguredEmail(): string | null {
  const value = CONTACT_CONFIG.email.trim();
  if (!isConfiguredText(value)) return null;
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) return null;
  return value;
}

export function getConfiguredPhone(): { display: string; href: string } | null {
  const value = CONTACT_CONFIG.phoneDisplay.trim();
  if (!isConfiguredText(value)) return null;
  const digits = value.replace(/[^\d+]/g, '');
  if (digits.length < 7) return null;
  return { display: value, href: `tel:${digits}` };
}

export function getConfiguredSocialLinks(): Array<{ label: string; url: string }> {
  return CONTACT_CONFIG.socialLinks.filter((item) => {
    if (!isConfiguredText(item.url)) return false;
    try {
      const parsed = new URL(item.url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:';
    } catch {
      return false;
    }
  });
}

export function getWhatsAppUrl(customMessage?: string): string {
  const message = encodeURIComponent(
    customMessage || CONTACT_CONFIG.whatsappPrefillMessage
  );
  const raw = CONTACT_CONFIG.whatsappNumber.trim();
  const digits = isConfiguredText(raw) ? raw.replace(/[^\d]/g, '') : '';

  if (digits.length >= 10) {
    return `https://wa.me/${digits}?text=${message}`;
  }
  // Safe official WhatsApp click-to-chat fallback when business number placeholder hasn't been replaced yet
  return `https://api.whatsapp.com/send?text=${message}`;
}

export function hasConfiguredWhatsAppNumber(): boolean {
  const raw = CONTACT_CONFIG.whatsappNumber.trim();
  if (!isConfiguredText(raw)) return false;
  return raw.replace(/[^\d]/g, '').length >= 10;
}

export interface ServiceCategory {
  id: string;
  number: string;
  title: string;
  inquiryServiceValue: string;
  summary: string;
  items: string[];
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'branding-print',
    number: '01',
    title: 'Branding & Print Design',
    inquiryServiceValue: 'Branding & Print Design',
    summary:
      'Distinctive visual identities and print collateral designed to make your business unmistakable in person, on paper, and across signage.',
    items: [
      'Logo design',
      'Business cards and stationery',
      'Brochures, pamphlets, and flyers',
      'Banners, hoardings, and signboards',
      'Invitation and festival cards',
    ],
  },
  {
    id: 'packaging-exhibitions',
    number: '02',
    title: 'Packaging, Advertising & Exhibitions',
    inquiryServiceValue: 'Packaging, Advertising & Exhibitions',
    summary:
      'Shelf-ready packaging systems, print advertising, and large-format exhibition environments that draw attention and communicate product value.',
    items: [
      'Labels and tags',
      'Bag and packaging design',
      'Magazine advertisements',
      'Exhibition stall design',
    ],
  },
  {
    id: 'digital-social',
    number: '03',
    title: 'Digital & Social Media',
    inquiryServiceValue: 'Digital & Social Media',
    summary:
      'Consistent, scroll-stopping campaign visuals crafted for product launches, festive promotions, and everyday brand storytelling.',
    items: [
      'Social media posts, campaign creatives, and promotional graphics',
    ],
  },
  {
    id: 'websites-whatsapp',
    number: '04',
    title: 'Websites & WhatsApp Automation',
    inquiryServiceValue: 'Static / Business Website',
    summary:
      'Fast, mobile-friendly websites, client Shopify stores, and structured WhatsApp workflows built to convert visitors into inquiries.',
    items: [
      'Static business websites, landing pages, and portfolio websites',
      'Shopify store design and setup, including products, collections, and theme customisation',
      'WhatsApp chatbot setup with Cloudflare Workers for webhook handling where required',
    ],
  },
];

export const INQUIRY_SERVICE_OPTIONS = [
  'Branding & Print Design',
  'Packaging, Advertising & Exhibitions',
  'Digital & Social Media',
  'Static / Business Website',
  'Shopify Store Design & Setup',
  'WhatsApp Chatbot & Automation',
  'Multiple Services / Full Brand Rollout',
] as const;

export const BUDGET_OPTIONS = [
  'Under ₹15,000',
  '₹15,000 – ₹40,000',
  '₹40,000 – ₹1,00,000',
  '₹1,00,000+',
  'Flexible / Discuss on call',
] as const;

/**
 * Supplied Client Logos & Testimonials Only.
 * Add your real client logos and approved testimonials here when ready.
 * Empty arrays keep these sections completely hidden—no placeholder endorsements are ever shown.
 */
export interface ClientLogo {
  name: string;
  logoSrc: string;
  alt: string;
}

export interface ClientTestimonial {
  quote: string;
  authorName: string;
  role: string;
  company: string;
}

export const SUPPLIED_CLIENT_LOGOS: ClientLogo[] = [];

export const SUPPLIED_TESTIMONIALS: ClientTestimonial[] = [];
