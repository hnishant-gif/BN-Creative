import { useState } from 'react';
import {
  PORTFOLIO_FILTERS,
  getVisibleProjects,
  type PortfolioCategory,
  type PortfolioProject,
} from '../data/projects';
import { PortfolioCard } from '../components/PortfolioCard';
import { getWhatsAppUrl } from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

interface PortfolioPageProps {
  onSelectProject: (project: PortfolioProject) => void;
  onOpenQuote: (preselectedService?: string) => void;
}

export function PortfolioPage({
  onSelectProject,
  onOpenQuote,
}: PortfolioPageProps) {
  usePageMeta(
    'Portfolio | Selected Brand, Print, Packaging & Web Work — BN Creative',
    'Browse selected branding, print design, packaging, social media, and website projects by BN Creative in Surat, Gujarat.'
  );

  const [activeFilter, setActiveFilter] = useState<'All' | PortfolioCategory>('All');
  const projects = getVisibleProjects(activeFilter);

  return (
    <div>
      {/* Header & Interactive Filter Bar */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-10 md:pt-20 md:pb-12 space-y-10">
        <div className="max-w-3xl space-y-4">
          <p className="text-sm font-medium text-[#C45308]">Portfolio</p>
          <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] leading-[1.08] text-balance">
            Selected work across brand identity, print, packaging, and digital
          </h1>
          <p className="text-base sm:text-lg text-[#44403C] leading-relaxed">
            Click any project to inspect the gallery, read the project brief, and
            see the work delivered.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-2 border-b border-[#E6E0D6] pb-6">
          <div
            role="group"
            aria-label="Filter portfolio by discipline"
            className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 -mx-1 px-1"
          >
            {PORTFOLIO_FILTERS.map((filter) => {
              const isSelected = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter)}
                  className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#1C1917] text-white'
                      : 'bg-[#F2EFE9] text-[#44403C] hover:text-[#1C1917] hover:bg-[#E7E1D7]'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-[#57534E] tabular-nums whitespace-nowrap shrink-0">
            {projects.length} {projects.length === 1 ? 'project' : 'projects'}
          </p>
        </div>
      </section>

      {/* Large-Format Portfolio Grid */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pb-24">
        {projects.length === 0 ? (
          <div className="rounded-2xl border border-[#E6E0D6] bg-white px-8 py-16 text-center space-y-5 max-w-2xl mx-auto">
            <h2 className="font-display text-2xl font-bold text-[#1C1917]">
              Projects in this category are being curated
            </h2>
            <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
              We can share relevant samples from our Surat studio directly on
              WhatsApp or by email while we publish new case studies.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="px-5 py-2.5 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors cursor-pointer"
              >
                Request Portfolio Samples
              </button>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 text-sm font-semibold text-[#1C1917] border border-[#D8D0C4] hover:bg-[#F2EFE9] rounded-lg transition-colors"
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-12 gap-x-8 gap-y-14">
            {projects.map((project, index) => {
              // Editorial alternating scale so featured projects feel commanding
              const rowPosition = index % 4;
              const colClass =
                rowPosition === 0
                  ? 'md:col-span-7'
                  : rowPosition === 1
                    ? 'md:col-span-5'
                    : 'md:col-span-6';
              const isLarge = rowPosition === 0;

              return (
                <div key={project.id} className={colClass}>
                  <PortfolioCard
                    project={project}
                    onSelect={onSelectProject}
                    large={isLarge}
                  />
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
