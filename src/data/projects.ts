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
  /** Optional live URL associated with a specific web slide */
  liveUrl?: string;
  /** Set true for tall full-page website screenshots so they display top-aligned/unclipped */
  isTallLayout?: boolean;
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
   * Incomplete projects show neutral placeholders in preview and hide automatically
   * on the live site when VITE_LIVE_MODE="true".
   */
  isComplete: boolean;
  coverImage: string | null;
  coverAlt: string;
  /** Optional external link for live websites */
  liveUrl?: string;
  /** Keep top portion visible for full-page web layout screenshots */
  coverAlignTop?: boolean;
  gallery: ProjectGalleryItem[];
  brief: string;
  workDelivered: string;
  deliverables: string[];
  inquiryService: string;
}

/**
 * Real BN Creative Portfolio Catalog (77 designs organised into curated studio projects).
 *
 * Adding a new project:
 * 1. Add your images inside `/public/portfolio/work/` or `/public/portfolio/websites/`.
 * 2. Append a new PortfolioProject entry below and set `isComplete: true`.
 */
export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'aurelle-diamond-jewellery',
    title: 'Aurelle & Aurel Diamonds — Luxury Jewellery Campaigns',
    category: 'Branding',
    client: 'Aurelle & Aurel Diamonds',
    year: '2025',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: true,
    coverImage: '/portfolio/work/jewellery-04.webp',
    coverAlt: 'Aurelle architectural diamond ring luxury jewellery campaign visual',
    gallery: [
      {
        src: '/portfolio/work/jewellery-04.webp',
        alt: 'Aurelle architectural diamond ring campaign visual',
        caption: 'Aurelle’s Architectural Diamond Ring — Signature campaign key visual',
      },
      {
        src: '/portfolio/work/jewellery-03.webp',
        alt: 'Aurelle Diamond Rivière Elegance campaign layout',
        caption: 'Aurelle Diamond Rivière Elegance — Fine jewellery brand showcase',
      },
      {
        src: '/portfolio/work/jewellery-08.webp',
        alt: 'Platinum solitaire lasting promise diamond campaign',
        caption: 'Platinum solitaire, lasting promise — Bridal solitaire campaign',
      },
      {
        src: '/portfolio/work/editorial-collection-01.webp',
        alt: 'Aurelle platinum solitaire editorial advertising creative',
        caption: 'Aurelle — Platinum solitaire editorial advertisement',
      },
      {
        src: '/portfolio/work/jewellery-01.webp',
        alt: 'A twist of brilliance diamond ring advertisement',
        caption: 'A twist of brilliance — Luxury jewellery visual',
      },
      {
        src: '/portfolio/work/jewellery-02.webp',
        alt: 'Aurel Diamonds social ad showcase',
        caption: 'Aurel Diamonds — Social ad showcase',
      },
      {
        src: '/portfolio/work/jewellery-05.webp',
        alt: 'Emerald Edge in Diagonal Light jewellery creative',
        caption: 'Emerald Edge in Diagonal Light — High-contrast editorial lighting',
      },
      {
        src: '/portfolio/work/jewellery-06.webp',
        alt: 'Full circle in cobalt and diamonds jewellery campaign',
        caption: 'Full circle in cobalt and diamonds — Collection highlight',
      },
      {
        src: '/portfolio/work/jewellery-07.webp',
        alt: 'Midnight Navy Diamond Elegance jewellery showcase',
        caption: 'Midnight Navy Diamond Elegance — Dark-ground luxury framing',
      },
      {
        src: '/portfolio/work/jewellery-09.webp',
        alt: 'Quiet Diamond Elegance campaign layout',
        caption: 'Quiet Diamond Elegance — Minimal typographic pairing',
      },
      {
        src: '/portfolio/work/jewellery-10.webp',
        alt: 'Quietly unforgettable diamond pendant creative',
        caption: 'Quietly unforgettable diamond pendant — Pendant showcase',
      },
      {
        src: '/portfolio/work/jewellery-11.webp',
        alt: 'Sculpted petals frame diamond earrings creative',
        caption: 'Sculpted petals frame diamond earrings — Editorial detail visual',
      },
    ],
    brief:
      'Create a refined, high-contrast visual direction for diamond and fine jewellery collections rooted in Surat’s jewellery heritage, balancing crisp product clarity with editorial luxury.',
    workDelivered:
      '12 bespoke jewellery brand and advertising visuals featuring dramatic studio lighting compositions, disciplined serif-sans typography, and campaign-ready digital and print formats.',
    deliverables: [
      'Luxury Art Direction',
      'Jewellery Campaign Visuals',
      'Editorial Ad Layouts',
      'Social Showcase Creatives',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'threadmix-bedding-packaging',
    title: 'Threadmix — Bedding Collection Packaging System',
    category: 'Packaging',
    client: 'Threadmix Home Textiles',
    year: '2024',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: true,
    coverImage: '/portfolio/work/collection-10.webp',
    coverAlt: 'Threadmix Daffodil bedding collection retail packaging artwork',
    gallery: [
      {
        src: '/portfolio/work/collection-10.webp',
        alt: 'Threadmix Daffodil bedding collection packaging artwork',
        caption: 'Threadmix — Daffodil collection retail packaging',
      },
      {
        src: '/portfolio/work/collection-11.webp',
        alt: 'Threadmix Giza bedding collection packaging artwork',
        caption: 'Threadmix — Giza collection packaging artwork',
      },
      {
        src: '/portfolio/work/collection-12.webp',
        alt: 'Threadmix Shadow bedding collection packaging artwork',
        caption: 'Threadmix — Shadow collection packaging artwork',
      },
      {
        src: '/portfolio/work/collection-13.webp',
        alt: 'Threadmix Golden collection bedding packaging artwork',
        caption: 'Threadmix — Golden collection packaging artwork',
      },
    ],
    brief:
      'Design a cohesive multi-SKU retail packaging family for four distinct bedding lines (Daffodil, Giza, Shadow, and Golden Collection) with strong shelf legibility and textile finish distinction.',
    workDelivered:
      'Complete four-variant packaging system including colour-coded collection identity, product hierarchy, lifestyle inlay framing, and commercial print-ready artwork.',
    deliverables: [
      'Multi-SKU Packaging Artwork',
      'Collection Colour Coding',
      'Retail Inlay & Label Hierarchy',
      'Commercial Print Prep',
    ],
    inquiryService: 'Packaging, Advertising & Exhibitions',
  },
  {
    id: 'us-dental-live-websites',
    title: 'U.S. Dental Practices — Live Responsive Websites',
    category: 'Websites',
    client: 'DentalWebsites.com & U.S. Dental Practices',
    year: '2023–2026',
    location: 'United States / Surat',
    featured: true,
    isComplete: true,
    coverImage: '/portfolio/websites/kgdentistry.webp',
    coverAlt: 'Keeter & Geiger Dentistry live responsive dental practice website homepage',
    liveUrl: 'https://www.kgdentistry.com/',
    coverAlignTop: true,
    gallery: [
      {
        src: '/portfolio/websites/kgdentistry.webp',
        alt: 'Keeter & Geiger Dentistry live website homepage',
        caption: 'Keeter & Geiger Dentistry — Practice overview, team, and appointment pathways',
        liveUrl: 'https://www.kgdentistry.com/',
      },
      {
        src: '/portfolio/websites/mtjulietfamilydentistry.webp',
        alt: 'Mt. Juliet Family & Cosmetic Dentistry live website',
        caption: 'Mt. Juliet Family & Cosmetic Dentistry — Service-focused patient journey',
        liveUrl: 'https://www.mtjulietfamilydentistry.com/',
      },
      {
        src: '/portfolio/websites/fallstondentist.webp',
        alt: 'Dr. Jason Lembach Fallston Dentist live website',
        caption: 'Dr. Jason Lembach — Fallston Dentist live practice website',
        liveUrl: 'https://www.fallstondentist.com/',
      },
      {
        src: '/portfolio/websites/lbidentist.webp',
        alt: 'Ocean Family Dental live website homepage',
        caption: 'Ocean Family Dental — Coastal family practice web design',
        liveUrl: 'https://www.lbidentist.com/',
      },
      {
        src: '/portfolio/websites/schofielddental.webp',
        alt: 'Schofield Dental live website homepage',
        caption: 'Schofield Dental — Clean responsive practice site',
        liveUrl: 'https://www.schofielddental.com/',
      },
      {
        src: '/portfolio/websites/newtowndentalcare.webp',
        alt: 'Newtown Dental Care live website homepage',
        caption: 'Newtown Dental Care — Patient-friendly service architecture',
        liveUrl: 'https://www.newtowndentalcare.com/',
      },
      {
        src: '/portfolio/websites/westparksmiles.webp',
        alt: 'West Park Dental live website homepage',
        caption: 'West Park Dental — Modern cosmetic & family dentistry web presence',
        liveUrl: 'https://www.westparksmiles.com/',
      },
      {
        src: '/portfolio/websites/olgashvartsdmd.webp',
        alt: 'Olga Shvarts DMD Pennsylvania Center for Advanced Dentistry live website',
        caption: 'Olga Shvarts DMD — Pennsylvania Center for Advanced Dentistry',
        liveUrl: 'https://www.olgashvartsdmd.com/',
      },
      {
        src: '/portfolio/websites/myburnsvilledentist.webp',
        alt: 'Allen & Holm Family & Cosmetic Dentistry live website',
        caption: 'Allen & Holm Family & Cosmetic Dentistry — Responsive web presentation',
        liveUrl: 'https://www.myburnsvilledentist.com/',
      },
      {
        src: '/portfolio/websites/lawrencevilledentalarts.webp',
        alt: 'Lawrenceville Dental Arts live website homepage',
        caption: 'Lawrenceville Dental Arts — Visual hierarchy & supporting graphics',
        liveUrl: 'https://www.lawrencevilledentalarts.com/',
      },
      {
        src: '/portfolio/websites/wyclifffamilydentistry.webp',
        alt: 'Wycliff Family Dentistry live website homepage',
        caption: 'Wycliff Family Dentistry — Patient onboarding & responsive layout',
        liveUrl: 'https://www.wyclifffamilydentistry.com/',
      },
    ],
    brief:
      'Design and maintain conversion-focused, welcoming websites for U.S.-based family and cosmetic dental practices, making treatments, team credentials, and appointment scheduling effortless on every device.',
    workDelivered:
      '11 live responsive dental practice websites spanning UI/page layout design, visual hierarchy, custom graphics, responsive front-end presentation, and ongoing maintenance.',
    deliverables: [
      'Responsive UI & Page Layouts',
      'Patient Conversion Pathways',
      'Web Graphics & Visual Assets',
      'Ongoing Site Maintenance',
    ],
    inquiryService: 'Static / Business Website',
  },
  {
    id: 'the-girl-station-print-cards',
    title: 'The Girl Station — Boutique Business Cards & Print Identity',
    category: 'Print',
    client: 'The Girl Station',
    year: '2024',
    location: 'Surat, Gujarat',
    featured: true,
    isComplete: true,
    coverImage: '/portfolio/work/food-travel-festival-10.webp',
    coverAlt: 'The Girl Station fashion boutique business card design concept 01',
    gallery: [
      {
        src: '/portfolio/work/food-travel-festival-10.webp',
        alt: 'The Girl Station fashion boutique business card design 01',
        caption: 'The Girl Station — Business card design 01',
      },
      {
        src: '/portfolio/work/food-travel-festival-11.webp',
        alt: 'The Girl Station fashion boutique business card design 02',
        caption: 'The Girl Station — Business card design 02',
      },
      {
        src: '/portfolio/work/food-travel-festival-12.webp',
        alt: 'The Girl Station fashion boutique business card concept 03',
        caption: 'The Girl Station — Business card concept 03',
      },
    ],
    brief:
      'Explore distinctive, print-ready business card concepts for a contemporary fashion boutique that feel memorable in hand and align with the store’s retail aesthetic.',
    workDelivered:
      'Three complete front-and-back business card directions exploring typography, tactile colour pairings, and clean contact hierarchy prepared for offset and foil print production.',
    deliverables: [
      'Business Card Design',
      'Stationery Directions',
      'Print-Ready CMYK Files',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'chemical-corporate-brochures',
    title: 'Chemical, Industrial & Corporate Brochure Designs',
    category: 'Print',
    client: 'Industrial, Chemical, Travel & Corporate Clients',
    year: '2024–2025',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: true,
    coverImage: '/assets/aistudio/ChemicalBrochure01_3689a324.jpg',
    coverAlt: 'Industrial chemical and laboratory corporate brochure cover layout in geometric blue framing',
    coverAlignTop: true,
    gallery: [
      {
        src: '/assets/aistudio/ChemicalBrochure01_3689a324.jpg',
        alt: 'Industrial chemical and laboratory brochure cover design with geometric diamond framing',
        caption: 'Chemical & Laboratory Brochure — Geometric diamond cover layout with QR contact footer',
      },
      {
        src: '/assets/aistudio/ChemicalBrochure02_8445b043.jpg',
        alt: 'Petrochemical and industrial manufacturing brochure cover in crimson and charcoal wave styling',
        caption: 'Petrochemical & Plant Brochure — High-contrast crimson and charcoal curved layout',
      },
      {
        src: '/assets/aistudio/ChemicalBrochure03_f63bc996.jpg',
        alt: 'Minimal geometric chemical brochure cover design with coral gradient circles',
        caption: 'Chemical Brochure Concept — Minimal modern geometric cover with coral gradient accents',
      },
      {
        src: '/assets/aistudio/ChemicalBrochure04_fabde2b8.jpg',
        alt: 'Travel and holiday package promotional brochure design in orange and deep navy',
        caption: 'Travel & Holiday Brochure — Promotional package layout with structured highlights and QR code',
      },
      {
        src: '/assets/aistudio/ChemicalBrochure05_58ef7168.jpg',
        alt: 'Corporate business brochure cover design with cyan geometric framing and editorial photography',
        caption: 'Corporate Business Brochure — Clean executive cover layout with geometric framing',
      },
    ],
    brief:
      'Design versatile, print-ready company and product brochures across chemical manufacturing, corporate services, and travel—giving businesses clear visual hierarchy, strong cover impact, and scannable contact blocks.',
    workDelivered:
      'Five bespoke brochure cover and layout concepts prepared for commercial offset and digital PDF distribution, balancing bold geometric framing, photography integration, and clear typographic structure.',
    deliverables: [
      'Corporate & Industrial Brochures',
      'Promotional Flyer Layouts',
      'Print-Ready CMYK Artwork',
      'Digital PDF Distribution Formats',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'br-techno-logo-brand',
    title: 'B&R Techno — Brand Identity & Corporate Mark',
    category: 'Branding',
    client: 'B&R Techno',
    year: '2021–2024',
    location: 'Gujarat, India',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/collection-14.webp',
    coverAlt: 'B&R Techno corporate logo design and brand mark',
    gallery: [
      {
        src: '/portfolio/work/collection-14.webp',
        alt: 'B&R Techno corporate logo design',
        caption: 'B&R Techno — Primary logo mark and typographic lockup',
      },
      {
        src: '/portfolio/work/br-techno-10.webp',
        alt: 'B&R Techno Stay at Home public awareness social creative',
        caption: 'B&R Techno — Public awareness corporate communication creative',
      },
      {
        src: '/portfolio/work/new-collection-03.webp',
        alt: 'B&R Techno Diwali branded greeting creative',
        caption: 'B&R Techno — Branded Diwali client greeting',
      },
    ],
    brief:
      'Establish a clean, dependable corporate logo and recurring branded communication language for B&R Techno across digital and client-facing touchpoints.',
    workDelivered:
      'Primary logo design, brand colour system, and branded corporate communication assets maintaining visual consistency across year-round outreach.',
    deliverables: [
      'Logo Design',
      'Brand Identity System',
      'Branded Communication Templates',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'limira-lab-grown-diamonds',
    title: 'LIMIRA — Lab-Grown Diamond Social & Ad Campaign',
    category: 'Social Media',
    client: 'LIMIRA Diamonds',
    year: '2025',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/Instagram-Post1.webp',
    coverAlt: 'LIMIRA lab-grown diamond jewellery Instagram post creative',
    gallery: [
      {
        src: '/portfolio/work/Instagram-Post1.webp',
        alt: 'LIMIRA A brighter tomorrow Instagram post creative',
        caption: 'LIMIRA — “A brighter tomorrow” Instagram feed creative',
      },
      {
        src: '/portfolio/work/Instagram-Post2.webp',
        alt: 'LIMIRA Instagram collection carousel creative',
        caption: 'LIMIRA — Instagram collection showcase',
      },
      {
        src: '/portfolio/work/Ad-Creative1.webp',
        alt: 'LIMIRA paid advertisement creative 01',
        caption: 'LIMIRA — Paid ad creative 01',
      },
      {
        src: '/portfolio/work/Ad-Creative2.webp',
        alt: 'LIMIRA paid advertisement creative 02',
        caption: 'LIMIRA — Paid ad creative 02',
      },
    ],
    brief:
      'Position a modern lab-grown diamond jewellery label for Instagram audiences and paid acquisition campaigns with crisp product storytelling and immediate visual polish.',
    workDelivered:
      'Cohesive set of Instagram posts and paid advertising creatives balancing fine jewellery photography, concise messaging, and clear call-to-action framing.',
    deliverables: [
      'Instagram Feed Creatives',
      'Paid Ad Visuals',
      'Campaign Copy Layout',
    ],
    inquiryService: 'Digital & Social Media',
  },
  {
    id: 'dental-fullpage-website-layouts',
    title: 'Healthcare & Dental — Full-Page Website UI Layouts',
    category: 'Websites',
    client: 'Designer of Smiles, Balboa, Bowen, Branson & Cincinnati Smile',
    year: '2024',
    location: 'United States',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/new-collection-01.webp',
    coverAlt: 'Designer of Smiles full-page dental website design layout',
    liveUrl: 'https://www.designerofsmiles.com/',
    coverAlignTop: true,
    gallery: [
      {
        src: '/portfolio/work/new-collection-01.webp',
        alt: 'Designer of Smiles full-page website layout',
        caption: 'Designer of Smiles — Cosmetic & general dentistry full-page layout',
        liveUrl: 'https://www.designerofsmiles.com/',
        isTallLayout: true,
      },
      {
        src: '/portfolio/work/collection-08.webp',
        alt: 'Balboa Dentistry website layout concept 01',
        caption: 'Balboa Dentistry — Full-page website layout 01',
        isTallLayout: true,
      },
      {
        src: '/portfolio/work/collection-09.webp',
        alt: 'Balboa Dentistry website layout concept 02',
        caption: 'Balboa Dentistry — Full-page website layout 02',
        isTallLayout: true,
      },
      {
        src: '/portfolio/work/collection-15.webp',
        alt: 'Bowen Legacy Dental full-page website layout',
        caption: 'Bowen Legacy Dental — Full-page website concept',
        isTallLayout: true,
      },
      {
        src: '/portfolio/work/collection-16.webp',
        alt: 'Branson Family Dentistry full-page website layout',
        caption: 'Branson Family Dentistry — Full-page website layout',
        isTallLayout: true,
      },
      {
        src: '/portfolio/work/new-collection-07.webp',
        alt: 'Cincinnati Smile Design full-page website layout',
        caption: 'Cincinnati Smile Design — Full-page website layout',
        isTallLayout: true,
      },
    ],
    brief:
      'Architect full-page custom website concepts for multi-specialty U.S. dental clinics—highlighting trust signals, doctor profiles, patient reviews, and clear appointment calls to action.',
    workDelivered:
      'Six full-page UI design layouts crafted for desktop and responsive implementation, combining serene healthcare colour palettes with structured section flow.',
    deliverables: [
      'Full-Page UI Concepts',
      'Information Architecture',
      'Responsive Section Grids',
      'Visual Design Systems',
    ],
    inquiryService: 'Static / Business Website',
  },
  {
    id: 'br-techno-festival-cards',
    title: 'B&R Techno — Festival & Seasonal Greeting Cards',
    category: 'Print',
    client: 'B&R Techno',
    year: '2021–2024',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/new-collection-03.webp',
    coverAlt: 'B&R Techno Diwali branded festival greeting card design',
    gallery: [
      {
        src: '/portfolio/work/new-collection-03.webp',
        alt: 'B&R Techno Diwali greetings design',
        caption: 'Diwali — Branded festival greeting creative',
      },
      {
        src: '/portfolio/work/br-techno-03.webp',
        alt: 'B&R Techno Dhanteras greetings design',
        caption: 'Dhanteras — Branded festival greeting',
      },
      {
        src: '/portfolio/work/br-techno-05.webp',
        alt: 'B&R Techno Dev Diwali greetings design',
        caption: 'Dev Diwali — Branded festival greeting',
      },
      {
        src: '/portfolio/work/br-techno-01.webp',
        alt: 'B&R Techno Vagh Baras greetings design',
        caption: 'Vagh Baras — Branded festival greeting',
      },
      {
        src: '/portfolio/work/br-techno-02.webp',
        alt: 'B&R Techno Ekadashi greetings design',
        caption: 'Ekadashi — Branded festival greeting',
      },
      {
        src: '/portfolio/work/br-techno-04.webp',
        alt: 'B&R Techno Guru Nanak Jayanti greetings design',
        caption: 'Guru Nanak Jayanti — Branded festival greeting',
      },
      {
        src: '/portfolio/work/br-techno-06.webp',
        alt: 'B&R Techno Christmas greetings design',
        caption: 'Christmas — Seasonal greeting creative',
      },
      {
        src: '/portfolio/work/br-techno-07.webp',
        alt: 'B&R Techno New Year greetings design',
        caption: 'New Year — Branded seasonal greeting',
      },
      {
        src: '/portfolio/work/br-techno-09.webp',
        alt: 'B&R Techno Ram Navami greetings design',
        caption: 'Ram Navami — Branded festival greeting',
      },
    ],
    brief:
      'Design an annual calendar of festive and seasonal greeting cards for client distribution across print and WhatsApp while keeping the company’s branding clear and tasteful.',
    workDelivered:
      'Nine custom festival greeting designs covering Diwali, Dhanteras, Dev Diwali, Vagh Baras, Ekadashi, Guru Nanak Jayanti, Ram Navami, Christmas, and New Year.',
    deliverables: [
      'Festival & Invitation Cards',
      'Print & WhatsApp Formats',
      'Consistent Brand Lockups',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'exhibition-posters-and-flyers',
    title: 'Posters, Service Flyers & Destination Print Series',
    category: 'Print',
    client: 'Common Space Gallery, Torque Auto Care, Roam & Co. & Open Trail',
    year: '2024–2025',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/editorial-collection-06.webp',
    coverAlt: 'Common Space Gallery Ways of Seeing art exhibition poster design',
    gallery: [
      {
        src: '/portfolio/work/editorial-collection-06.webp',
        alt: 'Common Space Gallery Ways of Seeing art exhibition poster',
        caption: 'Common Space Gallery — “Ways of seeing” art exhibition poster',
      },
      {
        src: '/portfolio/work/food-travel-festival-13.webp',
        alt: 'Torque Auto Care service promotion flyer design',
        caption: 'Torque Auto Care — Automotive service promotion flyer',
      },
      {
        src: '/portfolio/work/food-travel-festival-06.webp',
        alt: 'Roam & Co. Santorini travel destination poster',
        caption: 'Roam & Co. — Santorini destination poster',
      },
      {
        src: '/portfolio/work/food-travel-festival-07.webp',
        alt: 'Roam & Co. Amalfi Coast travel destination poster',
        caption: 'Roam & Co. — Amalfi Coast destination poster',
      },
      {
        src: '/portfolio/work/food-travel-festival-09.webp',
        alt: 'Open Trail Take the scenic route travel advertisement',
        caption: 'Open Trail — “Take the scenic route” print & display poster',
      },
    ],
    brief:
      'Create high-legibility posters and promotional flyers spanning gallery exhibitions, automotive servicing, and travel campaigns—each built to command attention at a glance.',
    workDelivered:
      'Five print-ready posters and promotional flyers balancing bold display typography, clear offer hierarchy, and commercial print margins.',
    deliverables: [
      'Exhibition Poster Design',
      'Promotional Flyers',
      'Travel Posters',
      'Print-Ready Artwork',
    ],
    inquiryService: 'Branding & Print Design',
  },
  {
    id: 'mira-sillage-product-packaging-ads',
    title: 'Mira Skin & Sillage — Skincare & Fragrance Product Campaigns',
    category: 'Packaging',
    client: 'Mira Skin & Sillage Fragrance',
    year: '2025',
    location: 'India',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/food-travel-festival-04.webp',
    coverAlt: 'Mira Skin daily moisturiser product launch and bottle visual',
    gallery: [
      {
        src: '/portfolio/work/food-travel-festival-04.webp',
        alt: 'Mira Skin daily moisturiser launch campaign',
        caption: 'Mira Skin — Daily moisturiser product launch',
      },
      {
        src: '/portfolio/work/food-travel-festival-05.webp',
        alt: 'Mira Skin A daily ritual skincare product advertisement',
        caption: 'Mira Skin — “A daily ritual” product advertisement',
      },
      {
        src: '/portfolio/work/editorial-collection-02.webp',
        alt: 'Sillage Leave a little of yourself fragrance product advertisement',
        caption: 'Sillage — “Leave a little of yourself” fragrance advertisement',
      },
    ],
    brief:
      'Showcase beauty, skincare, and fragrance packaging through clean editorial product staging suitable for magazine advertisements and retail launches.',
    workDelivered:
      'Three product-led print and digital advertising visuals accentuating bottle silhouettes, label clarity, and calm luxury typography.',
    deliverables: [
      'Product Launch Visuals',
      'Magazine Ad Layouts',
      'Packaging Presentation',
    ],
    inquiryService: 'Packaging, Advertising & Exhibitions',
  },
  {
    id: 'livify-interiors-social',
    title: 'Livify Interiors — Festive & Luxury Living Social Series',
    category: 'Social Media',
    client: 'Livify Interior Design',
    year: '2024',
    location: 'Surat, Gujarat',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/food-travel-festival-03.webp',
    coverAlt: 'Livify Interiors luxury Navratri festive social media creative',
    gallery: [
      {
        src: '/portfolio/work/food-travel-festival-03.webp',
        alt: 'Livify Luxury Navratri celebration social creative',
        caption: 'Livify — Luxury Navratri celebration creative',
      },
      {
        src: '/portfolio/work/food-travel-festival-08.webp',
        alt: 'Livify Shubh Navratri festive greeting creative',
        caption: 'Livify — Shubh Navratri festive greeting',
      },
      {
        src: '/portfolio/work/food-travel-festival-15.webp',
        alt: 'Livify Warm Navratri elegance interior creative',
        caption: 'Livify — Warm Navratri elegance',
      },
      {
        src: '/portfolio/work/food-travel-festival-16.webp',
        alt: 'Livify Emerald living room interior showcase',
        caption: 'Livify — Emerald living room festive showcase',
      },
      {
        src: '/portfolio/work/food-travel-festival-17.webp',
        alt: 'Livify Timeless emerald interior festive creative',
        caption: 'Livify — Timeless emerald interior',
      },
    ],
    brief:
      'Craft an elevated Navratri and seasonal social media series for an interior design studio that celebrates festive warmth without losing architectural sophistication.',
    workDelivered:
      'Five coordinated social media creatives weaving festive motifs seamlessly into luxury residential interiors.',
    deliverables: [
      'Festive Social Media Series',
      'Interior Brand Storytelling',
      'Consistent Visual Templates',
    ],
    inquiryService: 'Digital & Social Media',
  },
  {
    id: 'food-coffee-social-creatives',
    title: 'Fold Coffee, Fresh Table & Healthy Bowls — Food & Café Social',
    category: 'Social Media',
    client: 'Fold Coffee, Fresh Table & Healthy Bowls',
    year: '2025',
    location: 'India',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/editorial-collection-03.webp',
    coverAlt: 'Fold Coffee Pause pour enjoy social media creative',
    gallery: [
      {
        src: '/portfolio/work/editorial-collection-03.webp',
        alt: 'Fold Coffee Pause pour enjoy social creative',
        caption: 'Fold Coffee — “Pause, pour, enjoy” social media creative',
      },
      {
        src: '/portfolio/work/food-travel-festival-01.webp',
        alt: 'Fresh Table Fresh food better days social ad 01',
        caption: 'Fresh Table — “Fresh food, better days” campaign 01',
      },
      {
        src: '/portfolio/work/food-travel-festival-02.webp',
        alt: 'Fresh Table Fresh food better days social ad 02',
        caption: 'Fresh Table — “Fresh food, better days” campaign 02',
      },
      {
        src: '/portfolio/work/food-travel-festival-19.webp',
        alt: 'Healthy Bowls Fresh lunch full of flavour social creative',
        caption: 'Healthy Bowls — “Fresh lunch, full of flavour” social creative',
      },
    ],
    brief:
      'Develop appetizing, crisp social media campaign visuals for cafés and healthy food brands designed to stand out cleanly in crowded mobile feeds.',
    workDelivered:
      'Four food and beverage social creatives combining warm natural-light food photography with bold, uncluttered headline treatments.',
    deliverables: [
      'Social Media Posts',
      'Promotional Food Ads',
      'Mobile-First Layouts',
    ],
    inquiryService: 'Digital & Social Media',
  },
  {
    id: 'multi-sector-advertising-campaigns',
    title: 'Multi-Sector Brand & Product Advertising Showcase',
    category: 'Social Media',
    client: 'Axis Auto, Aangan Residences, Pace, Casa Fern, Mono & More',
    year: '2024–2025',
    location: 'Surat & Pan-India',
    featured: false,
    isComplete: true,
    coverImage: '/portfolio/work/collection-07.webp',
    coverAlt: 'AXIS AUTO Drive with confidence automotive display advertisement',
    gallery: [
      {
        src: '/portfolio/work/collection-07.webp',
        alt: 'AXIS AUTO Drive with confidence automotive advertisement',
        caption: 'AXIS AUTO — “Drive with confidence” automotive display ad',
      },
      {
        src: '/portfolio/work/collection-17.webp',
        alt: 'Aangan Residences Everyday living real estate launch ad',
        caption: 'Aangan Residences — Real estate property launch advertisement',
      },
      {
        src: '/portfolio/work/editorial-collection-04.webp',
        alt: 'Mono Make room for sound personal audio product advertisement',
        caption: 'Mono — “Make room for sound” personal audio advertisement',
      },
      {
        src: '/portfolio/work/editorial-collection-05.webp',
        alt: 'Arc & Grain Good form better living furniture advertisement',
        caption: 'Arc & Grain — “Good form, better living” furniture campaign',
      },
      {
        src: '/portfolio/work/new-collection-05.webp',
        alt: 'Pace Studio Build strength find your pace fitness advertisement',
        caption: 'Pace Studio — Fitness training campaign creative',
      },
      {
        src: '/portfolio/work/new-collection-06.webp',
        alt: 'Casa Fern A slower stay hospitality retreat advertisement',
        caption: 'Casa Fern — Hospitality retreat advertisement',
      },
      {
        src: '/portfolio/work/new-collection-11.webp',
        alt: 'Clearpath Cover Life moves forward insurance social ad',
        caption: 'Clearpath Cover — Insurance social advertisement',
      },
      {
        src: '/portfolio/work/food-travel-festival-14.webp',
        alt: 'Northline Creative careers design education admissions ad',
        caption: 'Northline — Design education admissions campaign',
      },
      {
        src: '/portfolio/work/food-travel-festival-18.webp',
        alt: 'Form & Field Wear your own rhythm fashion collection ad',
        caption: 'Form & Field — Fashion collection campaign creative',
      },
    ],
    brief:
      'Deliver versatile digital advertising and campaign creatives across real estate, automotive, hospitality, furniture, fitness, fashion, audio, education, and financial services.',
    workDelivered:
      'Nine campaign creatives tailored to each sector’s distinct audience tone, product photography style, and promotional call to action.',
    deliverables: [
      'Digital Ad Creatives',
      'Real Estate & Product Campaigns',
      'Display & Social Layouts',
    ],
    inquiryService: 'Digital & Social Media',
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
