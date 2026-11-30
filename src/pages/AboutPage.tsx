import { ArrowRight } from 'lucide-react';
import { STUDIO_INFO, getWhatsAppUrl } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';
import type { PageRoute } from '../components/Header';

interface AboutPageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenQuote: (preselectedService?: string) => void;
}

const STUDIO_PRINCIPLES = [
  {
    number: '01',
    title: 'Clear Brief, Honest Direction',
    description:
      'Every project starts by listening to your business goals, target customers, and budget—so design decisions solve real commercial needs rather than chasing short-lived trends.',
  },
  {
    number: '02',
    title: 'Print & Digital Craft Together',
    description:
      'Because we handle brand identity, print production, packaging, social media, and web development in-house, your business looks consistent on a visiting card, a showroom hoarding, and a mobile screen.',
  },
  {
    number: '03',
    title: 'Built to Launch Smoothly',
    description:
      'From CMYK press-ready artwork and packaging dielines to fast static websites and client Shopify setups, we hand over organised deliverables ready for printers, developers, and customers.',
  },
];

export function AboutPage({ onNavigate, onOpenQuote }: AboutPageProps) {
  usePageMeta(
    'About BN Creative | Branding & Design Studio in Surat Since 2014',
    'Learn about BN Creative, an independent branding, graphic design, packaging, and website development studio in Surat, Gujarat established on 4 July 2014.'
  );

  return (
    <div>
      {/* Editorial Intro */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 md:pt-20 md:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <div className="lg:col-span-8 space-y-6">
            <p className="text-sm font-medium text-[#C45308]">
              About {STUDIO_INFO.name}
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] leading-[1.08] text-balance">
              Thoughtful design shaped around your goals, audience, and budget.
            </h1>
            <p className="text-lg sm:text-xl text-[#1C1917] leading-relaxed pt-2">
              We develop creative, high-impact design that helps businesses reach
              more people and communicate clearly with their customers. From a
              first logo to a complete brand rollout, we develop solutions around
              the client’s goals, audience, and budget.
            </p>
            <p className="text-base text-[#44403C] leading-relaxed max-w-2xl">
              Founded in Surat, Gujarat on 4 July 2014, BN Creative partners with
              local entrepreneurs, manufacturers, retail brands, and established
              organisations across Surat and beyond. Whether you are launching a
              new venture or refreshing an established name, we keep the process
              direct, collaborative, and focused on results you can put to work
              immediately.
            </p>
          </div>

          <aside className="lg:col-span-4 rounded-2xl bg-[#F2EFE9] border border-[#E6E0D6] p-7 sm:p-8 space-y-6">
            <img
              src={STUDIO_INFO.logoSrc}
              alt={STUDIO_INFO.logoAlt}
              referrerPolicy="no-referrer"
              className="h-14 w-auto object-contain"
            />
            <dl className="space-y-4 text-sm border-t border-[#DDD5C9] pt-5">
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Studio</dt>
                <dd className="font-semibold text-[#1C1917] text-right">
                  {STUDIO_INFO.name}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Established</dt>
                <dd className="font-semibold text-[#1C1917] tabular-nums text-right">
                  {STUDIO_INFO.established}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Based In</dt>
                <dd className="font-semibold text-[#1C1917] text-right">
                  {STUDIO_INFO.fullLocation}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-[#57534E]">Focus</dt>
                <dd className="font-semibold text-[#1C1917] text-right">
                  Branding, Print, Packaging &amp; Web
                </dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* Studio Approach */}
      <section className="bg-[#F2EFE9] border-t border-b border-[#E6E0D6] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
          <div className="max-w-2xl space-y-3">
            <p className="text-sm font-medium text-[#C45308]">How We Work</p>
            <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] text-balance">
              A direct, practical studio process
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-10">
            {STUDIO_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="pt-6 border-t border-[#D6CEC2] space-y-3"
              >
                <p className="text-sm font-semibold text-[#C45308] tabular-nums">
                  {item.number}.
                </p>
                <h3 className="font-display text-xl font-bold text-[#1C1917]">
                  {item.title}
                </h3>
                <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Next Step */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 py-20 md:py-24">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-3 max-w-2xl">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1C1917] text-balance">
              Let’s talk about your next design or web project in Surat
            </h2>
            <p className="text-base text-[#57534E]">
              Explore our services or send us a short brief to receive a tailored quote.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote()}
              className="inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Get a Quote
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-semibold text-[#1C1917] border border-[#D8D0C4] hover:bg-[#F2EFE9] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>View Services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm font-semibold text-[#57534E] hover:text-[#1C1917] px-2 py-2 whitespace-nowrap"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
