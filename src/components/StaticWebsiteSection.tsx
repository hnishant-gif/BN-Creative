import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  Info,
  LayoutTemplate,
  MapPin,
  MessageCircle,
  PackageSearch,
  type LucideIcon,
} from 'lucide-react';
import { motion } from 'motion/react';
import { getWhatsAppUrl } from '../data/siteConfig';

interface StaticWebsiteSectionProps {
  onOpenQuote: (preselectedService?: string) => void;
}

interface PageDeliverable {
  number: string;
  title: string;
  description: string;
  icon: LucideIcon;
  colSpan: string;
}

interface WebsitePackage {
  id: string;
  name: string;
  price: string;
  subtitle: string;
  inquiryService: string;
  whatsappMessage: string;
  popular?: boolean;
  features: string[];
}

const WHAT_WE_CREATE: PageDeliverable[] = [
  {
    number: '01.',
    title: 'Home Page',
    description: 'Professional homepage introducing your business.',
    icon: LayoutTemplate,
    colSpan: 'lg:col-span-2',
  },
  {
    number: '02.',
    title: 'About Us',
    description: 'Company information, story and mission.',
    icon: Building2,
    colSpan: 'lg:col-span-2',
  },
  {
    number: '03.',
    title: 'Services',
    description: 'Dedicated pages to showcase your services.',
    icon: Briefcase,
    colSpan: 'lg:col-span-2',
  },
  {
    number: '04.',
    title: 'Product Catalogue',
    description: 'Product images, descriptions and specifications.',
    icon: PackageSearch,
    colSpan: 'lg:col-span-3',
  },
  {
    number: '05.',
    title: 'Contact Us',
    description: 'Contact form, WhatsApp button, Google Maps and contact details.',
    icon: MapPin,
    colSpan: 'lg:col-span-3',
  },
];

const WEBSITE_PACKAGES: WebsitePackage[] = [
  {
    id: 'starter',
    name: 'STARTER WEBSITE',
    price: '₹14,999',
    subtitle: 'Ideal for small businesses & personal brands launching online',
    inquiryService: 'Starter Website – ₹14,999',
    whatsappMessage:
      'Hi B&N Creative, I am interested in the Starter Website package (₹14,999). Please share the next steps.',
    features: [
      'Up to 5 static pages',
      'Professional website design',
      'Mobile responsive layout',
      'WhatsApp integration',
      'Contact form',
      'Basic SEO setup',
      'Social media links',
    ],
  },
  {
    id: 'business',
    name: 'BUSINESS WEBSITE',
    price: '₹24,999',
    subtitle: 'Complete digital presence for growing service & product companies',
    inquiryService: 'Business Website – ₹24,999',
    whatsappMessage:
      'Hi B&N Creative, I am interested in the Business Website package (₹24,999). Please share the next steps.',
    popular: true,
    features: [
      'Up to 8 static pages',
      'Custom UI design',
      'Mobile and tablet responsive',
      'Service and product pages',
      'Contact form and Google Maps',
      'WhatsApp integration',
      'Google Analytics setup',
      'Basic SEO optimisation',
    ],
  },
  {
    id: 'professional',
    name: 'PROFESSIONAL WEBSITE',
    price: '₹39,999',
    subtitle: 'Bespoke design & catalogue experience for established brands',
    inquiryService: 'Professional Website – ₹39,999',
    whatsappMessage:
      'Hi B&N Creative, I am interested in the Professional Website package (₹39,999). Please share the next steps.',
    features: [
      'Up to 12 static pages',
      'Premium custom design',
      'Advanced UI interactions',
      'Product catalogue pages',
      'Mobile responsive development',
      'WhatsApp and enquiry integration',
      'SEO-friendly structure',
      'Image optimisation',
      '30 days post-launch support',
    ],
  },
];

const ADDITIONAL_SERVICES = [
  { label: 'Additional static page', price: '₹1,500' },
  { label: 'Custom-designed page', price: '₹3,000' },
  { label: 'Website content writing', price: '₹1,000 per page' },
  { label: 'Website maintenance', price: 'Starting at ₹2,000/month' },
] as const;

const WHY_CHOOSE_ITEMS = [
  'Professional and creative designs',
  'Fast-loading websites',
  'Mobile-friendly layouts',
  'Affordable website packages',
  'SEO-friendly structure',
  'Personalised business solutions',
  'Reliable customer support',
] as const;

const IMPORTANT_INFORMATION = [
  'These are static websites built with HTML, CSS and JavaScript.',
  'No admin panel or database is included.',
  'Product pages are catalogue/display pages, not e-commerce checkout pages.',
  'Domain, hosting and third-party paid services are extra.',
  'Content and images are supplied by the client unless content writing is purchased.',
  'Additional features are quoted separately.',
] as const;

export function StaticWebsiteSection({ onOpenQuote }: StaticWebsiteSectionProps) {
  const generalWebsiteWhatsApp = getWhatsAppUrl(
    'Hi B&N Creative, I would like to discuss a static website design and development project for my business.'
  );

  return (
    <section
      id="static-website-development"
      aria-labelledby="static-website-heading"
      className="bg-white border-t border-[#E6E0D6] py-20 md:py-28"
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-20 md:space-y-24">
        {/* Section Intro */}
        <motion.div
          initial={{ opacity: 0.92, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.05 }}
          transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-4"
        >
          <p className="text-sm font-medium text-[#57534E]">
            <span className="font-semibold text-[#C45308]">B&amp;N Creative</span>
            <span aria-hidden="true" className="mx-2 text-[#D8D0C4]">·</span>
            <span>Static Website Design &amp; Development</span>
          </p>

          <h2
            id="static-website-heading"
            className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-[#1C1917] leading-[1.1] text-balance"
          >
            Professional Static Website Design &amp; Development
          </h2>

          <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
            Get your business online with a beautiful, fast-loading and
            mobile-friendly website. We create professional websites that help
            your business build trust, showcase services and connect with
            customers.
          </p>
        </motion.div>

        {/* What We Create */}
        <div className="space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#C45308]">
                Core Pages &amp; Structure
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917]">
                What We Create
              </h3>
            </div>
            <p className="text-sm text-[#57534E] max-w-md">
              Structured, conversion-ready pages tailored to present your brand
              clearly on every screen size.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-5">
            {WHAT_WE_CREATE.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.article
                  key={item.title}
                  initial={{ opacity: 0.92, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.25,
                    delay: idx * 0.03,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`${item.colSpan} group rounded-2xl bg-[#FAF8F5] border border-[#E6E0D6] hover:border-[#F28123] p-6 sm:p-7 transition-all duration-150 ease-out hover:-translate-y-0.5 flex flex-col justify-between gap-6`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="w-11 h-11 rounded-xl bg-white border border-[#E6E0D6] flex items-center justify-center text-[#C45308] group-hover:bg-[#C45308] group-hover:text-white group-hover:border-[#C45308] transition-colors duration-150 shrink-0">
                      <Icon className="w-5 h-5" aria-hidden="true" />
                    </div>
                    <span className="text-xs font-semibold text-[#78716C] tabular-nums">
                      {item.number}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-display text-xl font-bold tracking-tight text-[#1C1917]">
                      {item.title}
                    </h4>
                    <p className="text-sm sm:text-[15px] text-[#44403C] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Website Packages & Pricing */}
        <div className="space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5">
            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#C45308]">
                Transparent Packages
              </p>
              <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917]">
                Website Packages &amp; Pricing
              </h3>
            </div>
            <p className="text-sm text-[#57534E]">
              Fixed-scope packages built with clean HTML, CSS and JavaScript
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 items-stretch pt-1">
            {WEBSITE_PACKAGES.map((pkg, idx) => {
              const isPopular = Boolean(pkg.popular);
              return (
                <motion.article
                  key={pkg.id}
                  initial={{ opacity: 0.92, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.05 }}
                  transition={{
                    duration: 0.28,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`rounded-2xl flex flex-col overflow-hidden transition-transform duration-200 ease-out hover:-translate-y-1 ${
                    isPopular
                      ? 'bg-[#1C1917] text-[#FAF8F5] border-2 border-[#F28123] shadow-[0_24px_56px_-24px_rgba(28,25,23,0.38)] lg:-translate-y-2'
                      : 'bg-[#FAF8F5] text-[#1C1917] border border-[#E6E0D6] hover:border-[#D8C5B4]'
                  }`}
                >
                  {isPopular && (
                    <div className="bg-[#C45308] text-white px-6 sm:px-7 py-2.5 flex items-center justify-between text-xs font-semibold">
                      <span>Most Popular</span>
                      <span className="text-white/90 font-medium">
                        Recommended for Businesses
                      </span>
                    </div>
                  )}

                  <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between gap-8">
                    <div className="space-y-6">
                      {/* Header & Price */}
                      <div
                        className={`space-y-3 pb-6 border-b ${
                          isPopular ? 'border-[#2E2A27]' : 'border-[#E6E0D6]'
                        }`}
                      >
                        <h4
                          className={`font-display text-base font-bold tracking-wide ${
                            isPopular ? 'text-[#F28123]' : 'text-[#C45308]'
                          }`}
                        >
                          {pkg.name}
                        </h4>

                        <div className="flex items-baseline gap-2">
                          <span
                            className={`font-display text-4xl sm:text-[2.65rem] font-extrabold tracking-tight tabular-nums ${
                              isPopular ? 'text-white' : 'text-[#1C1917]'
                            }`}
                          >
                            {pkg.price}
                          </span>
                          <span
                            className={`text-xs font-medium ${
                              isPopular ? 'text-[#B8B1A8]' : 'text-[#57534E]'
                            }`}
                          >
                            one-time
                          </span>
                        </div>

                        <p
                          className={`text-sm leading-relaxed ${
                            isPopular ? 'text-[#D6D0C8]' : 'text-[#57534E]'
                          }`}
                        >
                          {pkg.subtitle}
                        </p>
                      </div>

                      {/* Feature List */}
                      <ul className="space-y-3.5">
                        {pkg.features.map((feature) => (
                          <li
                            key={feature}
                            className="flex items-start gap-3 text-sm leading-snug"
                          >
                            <span
                              aria-hidden="true"
                              className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 ${
                                isPopular
                                  ? 'bg-[#F28123]/15 text-[#F28123]'
                                  : 'bg-[#C45308]/10 text-[#C45308]'
                              }`}
                            >
                              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                            </span>
                            <span
                              className={
                                isPopular ? 'text-[#EFECE6]' : 'text-[#292524]'
                              }
                            >
                              {feature}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Package Actions */}
                    <div className="space-y-3 pt-2">
                      <button
                        type="button"
                        onClick={() => onOpenQuote(pkg.inquiryService)}
                        className={`w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer ${
                          isPopular
                            ? 'bg-[#C45308] hover:bg-[#A84405] text-white'
                            : 'bg-[#1C1917] hover:bg-[#332E2A] text-white'
                        }`}
                      >
                        <span>Get a Free Quote</span>
                        <ArrowRight className="w-4 h-4" aria-hidden="true" />
                      </button>

                      <a
                        href={getWhatsAppUrl(pkg.whatsappMessage)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 text-xs font-semibold rounded-lg border transition-colors duration-150 whitespace-nowrap ${
                          isPopular
                            ? 'border-[#3B3531] text-[#D6D0C8] hover:border-[#F28123] hover:text-white'
                            : 'border-[#E6E0D6] text-[#44403C] hover:border-[#C45308] hover:text-[#1C1917] bg-white'
                        }`}
                      >
                        <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>

        {/* Additional Services & Why Choose B&N Creative */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-stretch">
          {/* Additional Services */}
          <div className="lg:col-span-6 rounded-2xl bg-[#FAF8F5] border border-[#E6E0D6] p-7 sm:p-9 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#C45308]">
                  Optional Add-Ons
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#1C1917]">
                  Additional Services
                </h3>
                <p className="text-sm text-[#57534E]">
                  Expand your static website anytime with extra pages, custom
                  copywriting, or ongoing monthly support.
                </p>
              </div>

              <dl className="divide-y divide-[#E6E0D6] border-t border-b border-[#E6E0D6]">
                {ADDITIONAL_SERVICES.map((addon) => (
                  <div
                    key={addon.label}
                    className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-4"
                  >
                    <dt className="text-sm sm:text-[15px] font-medium text-[#1C1917]">
                      {addon.label}
                    </dt>
                    <dd className="text-sm sm:text-base font-bold text-[#C45308] tabular-nums whitespace-nowrap">
                      {addon.price}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div>
              <button
                type="button"
                onClick={() => onOpenQuote('Static / Business Website')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors whitespace-nowrap cursor-pointer"
              >
                <span>Request custom add-on pricing</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Why Choose B&N Creative? */}
          <div className="lg:col-span-6 rounded-2xl bg-white border border-[#E6E0D6] p-7 sm:p-9 flex flex-col justify-between gap-6">
            <div className="space-y-6">
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#C45308]">
                  Our Studio Standard
                </p>
                <h3 className="font-display text-2xl font-bold tracking-tight text-[#1C1917]">
                  Why Choose B&amp;N Creative?
                </h3>
                <p className="text-sm text-[#57534E]">
                  Over a decade of design and web craft focused on clarity,
                  speed, and real business results.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4">
                {WHY_CHOOSE_ITEMS.map((reason) => (
                  <li
                    key={reason}
                    className="flex items-start gap-3 text-sm sm:text-[15px] text-[#292524]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 w-5 h-5 rounded-md bg-[#C45308]/10 text-[#C45308] flex items-center justify-center shrink-0"
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                    </span>
                    <span className="leading-snug font-medium">{reason}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-5 border-t border-[#E6E0D6] flex flex-wrap items-center justify-between gap-3 text-xs text-[#57534E]">
              <span>B&amp;N Creative · We Create Your Imagination</span>
              <span className="font-semibold text-[#1C1917] tabular-nums">
                Est. 2014 · Surat, India
              </span>
            </div>
          </div>
        </div>

        {/* Important Information */}
        <div className="rounded-2xl bg-[#FAF8F5] border border-[#E6E0D6] p-7 sm:p-9 space-y-6">
          <div className="flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-white border border-[#E6E0D6] flex items-center justify-center text-[#C45308] shrink-0">
              <Info className="w-5 h-5" aria-hidden="true" />
            </div>
            <div className="space-y-1">
              <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917]">
                Important Information
              </h3>
              <p className="text-sm text-[#57534E]">
                Clear project scope details before we begin designing and
                building your static website.
              </p>
            </div>
          </div>

          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-3.5 pt-2 border-t border-[#E6E0D6]">
            {IMPORTANT_INFORMATION.map((note) => (
              <li
                key={note}
                className="flex items-start gap-3 text-sm text-[#44403C] leading-relaxed"
              >
                <span
                  aria-hidden="true"
                  className="mt-2 w-1.5 h-1.5 rounded-full bg-[#C45308] shrink-0"
                />
                <span>{note}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Call to Action */}
        <div className="rounded-2xl bg-[#1C1917] text-[#FAF8F5] border border-[#2E2A27] px-7 py-12 sm:px-12 sm:py-14 md:px-16 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3.5">
            <p className="text-xs sm:text-sm font-semibold text-[#F28123]">
              B&amp;N Creative · We Create Your Imagination
            </p>
            <h3 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
              Ready to Take Your Business Online?
            </h3>
            <p className="text-base text-[#D6D0C8] leading-relaxed max-w-2xl">
              Let&apos;s build a professional website that represents your brand
              and helps your business grow.
            </p>
          </div>

          <div className="lg:col-span-5 flex flex-col sm:flex-row lg:justify-end gap-3.5">
            <button
              type="button"
              onClick={() => onOpenQuote('Static / Business Website')}
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>Get a Free Quote</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={generalWebsiteWhatsApp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 py-3.5 px-6 text-sm font-semibold text-[#FAF8F5] border border-[#443E3A] hover:border-[#F28123] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              <MessageCircle className="w-4 h-4 text-[#F28123]" aria-hidden="true" />
              <span>Chat on WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
