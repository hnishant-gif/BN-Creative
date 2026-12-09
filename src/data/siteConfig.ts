import { assetUrl } from '../lib/paths';

export const STUDIO_INFO = {
  name: 'BN Creative',
  tagline: 'We Create Your Imagination',
  established: '4 July 2014',
  city: 'Surat',
  region: 'Gujarat',
  country: 'India',
  streetAddress: '401, Shubh Square, Opp. City Gold, Surat, Gujarat, India',
  fullLocation: 'Surat, Gujarat, India',
  logoSrc: assetUrl('/assets/aistudio/BN_Creatives_7f028585.png'),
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
  // Country code + number with digits only
  whatsappNumber: '919033764099',
  whatsappPrefillMessage: 'Hi BN Creative, I’d like to discuss a project.',

  // Primary studio email
  email: 'hnishant@gmail.com',

  // Studio phone number
  phoneDisplay: '+91 90337 64099',

  // Optional static form backend URL (e.g. Formspree https://formspree.io/f/xxxxxxx)
  // Configure via VITE_FORM_ENDPOINT in GitHub repository Variables for GitHub Pages.
  staticFormEndpoint: (import.meta.env.VITE_FORM_ENDPOINT || '').trim(),

  // Add real URLs below to display social links in Contact and Footer
  socialLinks: [
    { label: 'Instagram', url: 'REPLACE_WITH_INSTAGRAM_URL' },
    { label: 'Behance', url: 'REPLACE_WITH_BEHANCE_URL' },
    { label: 'LinkedIn', url: 'REPLACE_WITH_LINKEDIN_URL' },
    { label: 'Facebook', url: 'REPLACE_WITH_FACEBOOK_URL' },
  ],
} as const;

export const FOUNDER_PROFILE = {
  name: 'Nishant H. Rajput',
  role: 'Founder & Senior Web & Graphic Designer',
  experienceYears: '20+ years',
  resumeUrl: 'https://hnishant-gif.github.io/NishantCV/',
  summary:
    'Senior web and graphic designer with over 20 years of hands-on experience spanning responsive website design, UI/UX, dental and healthcare web platforms for U.S. practices, brand identity, packaging, and print production.',
  skills: {
    webDesign: [
      'HTML5 & CSS3',
      'Bootstrap & Responsive Design',
      'WordPress & Elementor',
      'Shopify Store Setup & Customisation',
      'UI/UX & Prototyping',
    ],
    graphicAndPrint: [
      'Figma & Adobe XD',
      'Adobe Photoshop & Illustrator',
      'Adobe InDesign & CorelDRAW',
      'Print Production & Pre-Press',
      'Packaging & Jewellery Creatives',
    ],
  },
  experience: [
    {
      period: '2023 – Present',
      role: 'Senior Web Designer',
      company: 'DentalWebsites.com',
      focus:
        'Designing and maintaining responsive dental websites, UI layouts, and visual assets for U.S.-based dental practices.',
    },
    {
      period: '2014 – Present',
      role: 'Founder & Creative Lead',
      company: 'BN Creative, Surat',
      focus:
        'Independent creative studio delivering brand identity, print collateral, packaging, jewellery campaigns, social media creatives, and websites.',
    },
    {
      period: '2013 – 2023',
      role: 'Senior Web Designer',
      company: 'S4 Technologies, Surat',
      focus:
        'Led responsive website concepts, redesigns, visual systems, and ongoing maintenance for healthcare and U.S. dental clients.',
    },
    {
      period: '2010 – 2013',
      role: 'Senior Web Designer',
      company: 'Spacecom Technologies Ltd., Mumbai',
      focus:
        'Designed web interfaces, user-facing modules, and production graphics for content-rich social platforms.',
    },
    {
      period: '2005 – 2010',
      role: 'Web & Graphic Designer',
      company: 'Neal InfoTech, Kintu Designs & DOTINFOSYS, Surat',
      focus:
        'Built static and interactive websites, page designs, and digital graphics for international and domestic clients.',
    },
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
  return `https://api.whatsapp.com/send?text=${message}`;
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
  'Starter Website – ₹14,999',
  'Business Website – ₹24,999',
  'Professional Website – ₹39,999',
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
 * Add approved client logos or client quotes here when ready.
 * Empty arrays keep these sections hidden cleanly.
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
