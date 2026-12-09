import { ArrowRight } from 'lucide-react';
import {
  SERVICE_CATEGORIES,
  STUDIO_INFO,
  SUPPLIED_CLIENT_LOGOS,
  SUPPLIED_TESTIMONIALS,
  getWhatsAppUrl,
} from '../data/siteConfig';
import { getFeaturedProjects, type PortfolioProject } from '../data/projects';
import { PortfolioCard } from '../components/PortfolioCard';
import { StaticWebsiteSection } from '../components/StaticWebsiteSection';
import { usePageMeta } from '../hooks/usePageMeta';
import type { PageRoute } from '../components/Header';

interface HomePageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenQuote: (preselectedService?: string) => void;
  onSelectProject: (project: PortfolioProject) => void;
}

export function HomePage({
  onNavigate,
  onOpenQuote,
  onSelectProject,
}: HomePageProps) {
  usePageMeta(
    'BN Creative | Branding, Graphic Design & Web Development in Surat',
    'BN Creative is a Surat-based creative studio helping businesses build their brand, create standout print and digital designs, and launch websites. Established 4 July 2014.'
  );

  const featuredProjects = getFeaturedProjects();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <div>
      {/* Editorial Split Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-20 md:pt-20 md:pb-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <p className="text-sm font-medium text-[#57534E]">
                Creative Studio in {STUDIO_INFO.city}, {STUDIO_INFO.region}{' '}
                <span aria-hidden="true" className="mx-2 text-[#C45308]">·</span>
                Est. {STUDIO_INFO.established}
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-[#1C1917] leading-[1.06] text-balance">
                {STUDIO_INFO.tagline}
              </h1>

              <p className="text-base sm:text-lg text-[#44403C] leading-relaxed max-w-2xl">
                BN Creative is a Surat-based creative studio helping businesses build
                their brand, create standout print and digital designs, and launch
                websites. Since 4 July 2014, we’ve worked with businesses at every
                stage, from startups to established organisations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                <span>View Our Work</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="inline-flex items-center justify-center px-6 py-3.5 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Get a Quote
              </button>
            </div>
          </div>

          {/* Right focal brand studio frame */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[320px] rounded-2xl bg-[#1C1917] text-[#FAF8F5] p-8 sm:p-10 flex flex-col justify-between border border-[#2E2A27]">
              <div className="flex items-center justify-between text-xs text-[#B8B1A8]">
                <span>{STUDIO_INFO.name}</span>
                <span>{STUDIO_INFO.fullLocation}</span>
              </div>

              <div className="py-8 flex items-center justify-center">
                <img
                  src={STUDIO_INFO.logoSrc}
                  alt={STUDIO_INFO.logoAlt}
                  referrerPolicy="no-referrer"
                  className="w-36 sm:w-44 h-auto object-contain"
                />
              </div>

              <div className="pt-6 border-t border-[#2E2A27] flex flex-wrap items-center justify-between gap-2 text-xs text-[#D6D0C8]">
                <span>Branding · Print · Packaging · Websites</span>
                <span className="text-[#F28123] font-medium tabular-nums">Since 2014</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Portfolio Section */}
      {featuredProjects.length > 0 && (
        <section
          aria-labelledby="featured-work-heading"
          className="border-t border-[#E6E0D6] py-20 md:py-28"
        >
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <p className="text-sm font-medium text-[#C45308]">Selected Work</p>
                <h2
                  id="featured-work-heading"
                  className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] text-balance"
                >
                  Crafted for brands across print, packaging, and web
                </h2>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('/portfolio')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors whitespace-nowrap self-start sm:self-end cursor-pointer"
              >
                <span>View full portfolio</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-12">
              {featuredProjects.map((project, index) => {
                const isWide = index === 0 || index === 3;
                return (
                  <div
                    key={project.id}
                    className={isWide ? 'md:col-span-7' : 'md:col-span-5'}
                  >
                    <PortfolioCard
                      project={project}
                      onSelect={onSelectProject}
                      large={isWide}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* Services Overview Section */}
      <section
        aria-labelledby="services-overview-heading"
        className="bg-[#F2EFE9] border-t border-[#E6E0D6] py-20 md:py-28"
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-14">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <p className="text-sm font-medium text-[#C45308]">What We Do</p>
              <h2
                id="services-overview-heading"
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#1C1917] text-balance"
              >
                Four focused disciplines under one studio roof
              </h2>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/services')}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors whitespace-nowrap self-start sm:self-end cursor-pointer"
            >
              <span>Explore all services</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>

          <div className="divide-y divide-[#DDD5C9] border-t border-b border-[#DDD5C9]">
            {SERVICE_CATEGORIES.map((category) => (
              <div
                key={category.id}
                className="py-8 md:py-10 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-1 text-sm font-semibold text-[#C45308] tabular-nums">
                  {category.number}.
                </div>
                <div className="lg:col-span-4">
                  <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917]">
                    {category.title}
                  </h3>
                </div>
                <div className="lg:col-span-5 space-y-3">
                  <p className="text-sm sm:text-base text-[#44403C] leading-relaxed">
                    {category.summary}
                  </p>
                  <p className="text-xs sm:text-sm text-[#57534E]">
                    {category.items.join(' · ')}
                  </p>
                </div>
                <div className="lg:col-span-2 lg:text-right pt-1">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(category.inquiryServiceValue)}
                    className="text-sm font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors whitespace-nowrap cursor-pointer"
                  >
                    Inquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standalone Static Website Design & Development Section */}
      <StaticWebsiteSection onOpenQuote={onOpenQuote} />

      {/* Supplied Client Logos (only shown when supplied in siteConfig.ts) */}
      {SUPPLIED_CLIENT_LOGOS.length > 0 && (
        <section className="border-t border-[#E6E0D6] py-16">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-8">
            <p className="text-sm font-medium text-[#57534E]">Selected Clients</p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 items-center">
              {SUPPLIED_CLIENT_LOGOS.map((client) => (
                <img
                  key={client.name}
                  src={client.logoSrc}
                  alt={client.alt}
                  referrerPolicy="no-referrer"
                  className="h-10 w-auto object-contain opacity-80"
                />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Supplied Testimonials (only shown when supplied in siteConfig.ts) */}
      {SUPPLIED_TESTIMONIALS.length > 0 && (
        <section className="border-t border-[#E6E0D6] py-20">
          <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#1C1917]">
              Client Perspectives
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SUPPLIED_TESTIMONIALS.map((item, idx) => (
                <blockquote
                  key={idx}
                  className="p-8 rounded-xl bg-white border border-[#E6E0D6] space-y-5"
                >
                  <p className="text-base text-[#1C1917] leading-relaxed">
                    “{item.quote}”
                  </p>
                  <footer className="text-sm text-[#57534E]">
                    <span className="font-semibold text-[#1C1917]">{item.authorName}</span>
                    {' · '}
                    <span>
                      {item.role}, {item.company}
                    </span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Invitation to Discuss a Project */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="rounded-2xl bg-[#1C1917] text-[#FAF8F5] px-7 py-12 sm:px-12 sm:py-16 md:px-16 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-4">
              <p className="text-sm font-medium text-[#F28123]">
                Start a Project
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white text-balance">
                Ready to build your brand, packaging, or website?
              </h2>
              <p className="text-base text-[#D6D0C8] leading-relaxed max-w-2xl">
                Tell us what you are planning. Whether you need a new logo, print
                collateral, a Shopify store, or a fast business website, we will put
                together a practical plan around your goals and budget.
              </p>
            </div>

            <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3.5 lg:items-end">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="w-full sm:w-auto lg:w-60 py-3.5 px-6 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                Get a Quote
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto lg:w-60 py-3.5 px-6 text-sm font-semibold text-center text-[#FAF8F5] border border-[#443E3A] hover:border-[#F28123] hover:text-white rounded-lg transition-colors duration-150 whitespace-nowrap"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
