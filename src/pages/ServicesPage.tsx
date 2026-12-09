import { ArrowRight } from 'lucide-react';
import { SERVICE_CATEGORIES, getWhatsAppUrl } from '../data/siteConfig';
import { StaticWebsiteSection } from '../components/StaticWebsiteSection';
import { usePageMeta } from '../hooks/usePageMeta';
import type { PageRoute } from '../components/Header';

interface ServicesPageProps {
  onNavigate: (path: PageRoute) => void;
  onOpenQuote: (preselectedService?: string) => void;
}

export function ServicesPage({ onNavigate, onOpenQuote }: ServicesPageProps) {
  usePageMeta(
    'Services | Branding, Print, Packaging, Shopify & Web Design — BN Creative Surat',
    'Explore BN Creative services in Surat: branding and print design, packaging and exhibition stalls, digital social media creatives, static websites, Shopify store setup, and WhatsApp automation.'
  );

  return (
    <div>
      {/* Header */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-16 md:pt-20 md:pb-20">
        <div className="max-w-3xl space-y-5">
          <p className="text-sm font-medium text-[#C45308]">Studio Services</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] leading-[1.08] text-balance">
            Branding, print, packaging, and digital solutions tailored to your business
          </h1>
          <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
            From foundational logos and print collateral to client Shopify stores
            and WhatsApp automation, every engagement is scoped clearly around what
            your business needs next.
          </p>
        </div>
      </section>

      {/* Four Service Categories */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-20 md:pb-28">
        <div className="divide-y divide-[#E6E0D6] border-t border-b border-[#E6E0D6]">
          {SERVICE_CATEGORIES.map((category) => (
            <article
              key={category.id}
              id={category.id}
              className="py-12 md:py-16 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start"
            >
              <div className="lg:col-span-5 space-y-4">
                <p className="text-sm font-semibold text-[#C45308] tabular-nums">
                  {category.number}.
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] text-balance">
                  {category.title}
                </h2>
                <p className="text-base text-[#44403C] leading-relaxed">
                  {category.summary}
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => onOpenQuote(category.inquiryServiceValue)}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#C45308] hover:text-[#A84405] transition-colors cursor-pointer"
                  >
                    <span>Request a quote for {category.title}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-7">
                <div className="rounded-xl bg-white border border-[#E6E0D6] p-6 sm:p-8">
                  <h3 className="text-xs font-semibold text-[#57534E] mb-4">
                    What’s Included
                  </h3>
                  <ul className="divide-y divide-[#EFECE6]">
                    {category.items.map((item) => (
                      <li
                        key={item}
                        className="py-3.5 first:pt-0 last:pb-0 flex items-start gap-3.5 text-sm sm:text-base text-[#1C1917]"
                      >
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#F28123] mt-2.5 shrink-0"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {category.id === 'websites-whatsapp' && (
                    <div className="mt-6 pt-5 border-t border-[#EFECE6] flex flex-wrap items-center gap-4 text-xs text-[#57534E]">
                      <button
                        type="button"
                        onClick={() => onOpenQuote('Shopify Store Design & Setup')}
                        className="font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors cursor-pointer"
                      >
                        Inquire about Shopify Store Setup
                      </button>
                      <span aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => onOpenQuote('WhatsApp Chatbot & Automation')}
                        className="font-semibold text-[#1C1917] hover:text-[#C45308] transition-colors cursor-pointer"
                      >
                        Inquire about WhatsApp Automation
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Standalone Static Website Design & Development Section */}
      <StaticWebsiteSection onOpenQuote={onOpenQuote} />

      {/* Bottom CTA */}
      <section className="bg-[#F2EFE9] border-t border-[#E6E0D6] py-16 md:py-20">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917]">
              Need a combined branding and website package?
            </h2>
            <p className="text-sm sm:text-base text-[#44403C]">
              We regularly help new and growing Surat businesses launch with a logo,
              print essentials, packaging, and website together.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenQuote('Multiple Services / Full Brand Rollout')}
              className="px-6 py-3 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              Get a Custom Quote
            </button>
            <button
              type="button"
              onClick={() => onNavigate('/portfolio')}
              className="px-5 py-3 text-sm font-semibold text-[#1C1917] border border-[#D8D0C4] hover:bg-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              View Portfolio
            </button>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-3 text-sm font-semibold text-[#57534E] hover:text-[#1C1917] whitespace-nowrap"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
