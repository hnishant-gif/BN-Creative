import { SITE_MODE } from './siteConfig';

export type PortfolioCategory =
  | 'Branding'
  | 'Print'
  | 'Packaging'
  | 'Social Media'
  | 'Websites';

export const PORTFOLIO_FILTERS: Array<'All' | PortfolioCategory> = [
  'All',
  'Branding',
  'Print',
  'Packaging',
  'Social Media',
  'Websites',
];

export interface ProjectGalleryItem {
  /** Path to image inside /public/portfolio/... or null when awaiting photography */
  src: string | null;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: PortfolioCategory;
  client: string;
  year: string;
  location: string;
  featured: boolean;
  /**
   * Set to true once your real cover image and final copy are added.
   * Incomplete projects show neutral placeholders in preview and hide automatically
   * on the live site when VITE_LIVE_MODE="true".
   */
  isComplete: boolean;
  /** Path to your real project cover image, e.g. '/portfolio/project-cover.jpg' */
  coverImage: string | null;
  coverAlt: string;
  gallery: ProjectGalleryItem[];
  brief: string;
  workDelivered: string;
  deliverables: string[];
  inquiryService: string;
  plateAspect: 'wide' | 'standard' | 'tall';
}

/**
 * Portfolio Catalog
 *
 * Adding a real BN Creative project:
 * 1. Place your project images inside `/public/portfolio/<project-slug>/`.
 * 2. Add or update an entry below with `coverImage: '/portfolio/<project-slug>/cover.jpg'`.
 * 3. Add gallery image paths inside `gallery`, update `brief` and `workDelivered`,
 *    and set `isComplete: true`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'kashi-textile-identity',
    title: 'Complete Brand Identity & Stationery Suite',
    category: 'Branding',
    client: 'Featured Branding Showcase (Preview)',
    year: '2024',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Complete Brand Identity & Stationery Suite',
    gallery: [
      {
        src: null,
        alt: 'Primary wordmark and monogram geometry preview plate',
        caption: 'Primary logo mark, grid proportions, and colour architecture',
      },
      {
        src: null,
        alt: 'Business cards, letterhead, and envelope stationery preview plate',
        caption: 'Print-ready business cards, letterheads, and corporate folders',
      },
      {
        src: null,
        alt: 'Outdoor showroom signboard application preview plate',
        caption: 'Architectural signage and brand rollout guidelines',
      },
    ],
    brief:
      'Replace this preview brief with your client’s business background, design challenge, and visual goals for their new brand identity.',
    workDelivered:
      'Logo design, visual identity system, colour and typography guidelines, print-ready business cards, stationery kit, and storefront signage specifications.',
    deliverables: [
      'Logo & Identity System',
      'Business Cards & Stationery',
      'Signboard Layout',
      'Brand Guidelines',
    ],
    inquiryService: 'Branding & Print Design',
    plateAspect: 'wide',
  },
  {
    id: 'artisan-spice-packaging',
    title: 'Retail Packaging, Labels & Carry Bag System',
    category: 'Packaging',
    client: 'Featured Packaging Showcase (Preview)',
    year: '2024',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Retail Packaging, Labels & Carry Bag System',
    gallery: [
      {
        src: null,
        alt: 'Front-of-pack retail box and label hierarchy preview plate',
        caption: 'Shelf-ready box front, product variant coding, and label hierarchy',
      },
      {
        src: null,
        alt: 'Packaging dieline and print finish specification preview plate',
        caption: 'Production dielines with foil, spot UV, and die-cut print notes',
      },
      {
        src: null,
        alt: 'Branded retail carry bag design preview plate',
        caption: 'Coordinated paper bag design for retail presentation',
      },
    ],
    brief:
      'Replace with your packaging project brief—product line, shelf positioning, and print production constraints.',
    workDelivered:
      'Multi-SKU label architecture, structural box artwork, print-ready dielines, barcode and nutrition panel layout, and matching retail carry bags.',
    deliverables: [
      'Product Labels & Tags',
      'Box & Pouch Artwork',
      'Retail Carry Bag',
      'Print-Ready Dielines',
    ],
    inquiryService: 'Packaging, Advertising & Exhibitions',
    plateAspect: 'standard',
  },
  {
    id: 'atelier-shopify-storefront',
    title: 'Custom Shopify Storefront & Collection Design',
    category: 'Websites',
    client: 'Featured Website Showcase (Preview)',
    year: '2025',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Custom Shopify Storefront & Collection Design',
    gallery: [
      {
        src: null,
        alt: 'Desktop and mobile Shopify storefront layout preview plate',
        caption: 'Responsive storefront design with tailored theme customisation',
      },
      {
        src: null,
        alt: 'Product collection filtering and detail layout preview plate',
        caption: 'Structured product collections, variant selectors, and inquiry touchpoints',
      },
    ],
    brief:
      'Replace with your client’s e-commerce or business website brief, catalogue structure, and conversion goals.',
    workDelivered:
      'Shopify theme customisation, homepage storytelling layout, product and collection setup, mobile checkout optimisation, and WhatsApp order inquiry integration.',
    deliverables: [
      'Shopify Theme Customisation',
      'Products & Collections Setup',
      'Mobile-First UI Design',
      'WhatsApp Inquiry Flow',
    ],
    inquiryService: 'Shopify Store Design & Setup',
    plateAspect: 'standard',
  },
  {
    id: 'trade-expo-brochure-print',
    title: 'Corporate Brochure, Catalogue & Trade Print Collateral',
    category: 'Print',
    client: 'Featured Print Showcase (Preview)',
    year: '2024',
    location: 'Gujarat, India',
    featured: true,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Corporate Brochure, Catalogue & Trade Print Collateral',
    gallery: [
      {
        src: null,
        alt: 'Multi-page brochure cover and editorial spread preview plate',
        caption: 'Structured grid spreads built for clear technical and product reading',
      },
      {
        src: null,
        alt: 'Hoarding, standee, and promotional flyer series preview plate',
        caption: 'Coordinated trade flyers, standees, and outdoor banner artwork',
      },
    ],
    brief:
      'Replace with your print collateral brief—target trade buyers, print format, paper stock, and distribution event.',
    workDelivered:
      '16-page company profile brochure, tri-fold product pamphlets, outdoor hoarding layouts, and CMYK pre-press files calibrated for commercial offset printing.',
    deliverables: [
      'Company Brochure',
      'Pamphlets & Flyers',
      'Banners & Hoardings',
      'CMYK Pre-Press Files',
    ],
    inquiryService: 'Branding & Print Design',
    plateAspect: 'wide',
  },
  {
    id: 'festive-social-campaign',
    title: 'Festive & Product Launch Social Media Campaign',
    category: 'Social Media',
    client: 'Featured Social Media Showcase (Preview)',
    year: '2025',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Festive & Product Launch Social Media Campaign',
    gallery: [
      {
        src: null,
        alt: 'Cohesive square and portrait social campaign grid preview plate',
        caption: 'Cohesive campaign grid system across feed posts and story formats',
      },
      {
        src: null,
        alt: 'Festive greeting and promotional creative templates preview plate',
        caption: 'Festival greeting creatives and promotional announcement graphics',
      },
    ],
    brief:
      'Replace with your digital campaign brief—launch window, key products highlighted, and target audience.',
    workDelivered:
      'Monthly social media post series, festive promotional graphics, story frames, and reusable campaign typography templates for consistent brand recall.',
    deliverables: [
      'Social Media Post Series',
      'Campaign Creatives',
      'Story & Ad Formats',
      'Festival Greetings',
    ],
    inquiryService: 'Digital & Social Media',
    plateAspect: 'standard',
  },
  {
    id: 'exhibition-stall-advertising',
    title: 'Exhibition Stall Graphics & Magazine Advertisement',
    category: 'Packaging',
    client: 'Featured Exhibition Showcase (Preview)',
    year: '2024',
    location: 'Surat & Mumbai',
    featured: false,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Exhibition Stall Graphics & Magazine Advertisement',
    gallery: [
      {
        src: null,
        alt: 'Trade exhibition booth backdrop and fascia design preview plate',
        caption: 'Large-format stall backdrop, fascia signage, and counter branding',
      },
      {
        src: null,
        alt: 'Full-page magazine print advertisement preview plate',
        caption: 'High-impact trade magazine full-page print advertisement',
      },
    ],
    brief:
      'Replace with your exhibition or print advertising brief—booth dimensions, footfall goals, and publication specs.',
    workDelivered:
      '3-wall exhibition stall graphic system, reception counter branding, product display callouts, and full-page trade magazine ad layout.',
    deliverables: [
      'Exhibition Stall Design',
      'Magazine Advertisement',
      'Large-Format Print Prep',
    ],
    inquiryService: 'Packaging, Advertising & Exhibitions',
    plateAspect: 'standard',
  },
  {
    id: 'corporate-static-website',
    title: 'Fast Static Business Website & WhatsApp Lead Flow',
    category: 'Websites',
    client: 'Featured Web Showcase (Preview)',
    year: '2025',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: false,
    coverImage: null,
    coverAlt: 'Neutral studio preview plate for Fast Static Business Website & WhatsApp Lead Flow',
    gallery: [
      {
        src: null,
        alt: 'Static business website homepage and service showcase preview plate',
        caption: 'Fast-loading static site architecture optimised for mobile visitors',
      },
      {
        src: null,
        alt: 'WhatsApp inquiry automation workflow preview plate',
        caption: 'Structured WhatsApp webhook intake via Cloudflare Workers',
      },
    ],
    brief:
      'Replace with your web development brief—business goals, key pages, and lead capture workflow.',
    workDelivered:
      'Responsive static business website, search-friendly page metadata, structured quote form, and Cloudflare Workers WhatsApp webhook workflow.',
    deliverables: [
      'Static Business Website',
      'Mobile Navigation & SEO',
      'WhatsApp Chatbot Webhook',
    ],
    inquiryService: 'Static / Business Website',
    plateAspect: 'standard',
  },
];

export function getVisibleProjects(
  category: 'All' | PortfolioCategory = 'All'
): PortfolioProject[] {
  const visible = SITE_MODE.hideIncompleteProjects
    ? PORTFOLIO_PROJECTS.filter((p) => p.isComplete && Boolean(p.coverImage))
    : PORTFOLIO_PROJECTS;

  if (category === 'All') return visible;
  return visible.filter((p) => p.category === category);
}

export function getFeaturedProjects(): PortfolioProject[] {
  const visible = getVisibleProjects('All');
  return visible.filter((p) => p.featured).slice(0, 4);
}
