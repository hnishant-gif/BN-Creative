import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';
import { assetUrl } from '../lib/paths';
import { PortfolioPlaceholder } from './PortfolioPlaceholder';

interface PortfolioCardProps {
  project: PortfolioProject;
  onSelect: (project: PortfolioProject) => void;
  large?: boolean;
}

export function PortfolioCard({ project, onSelect, large = false }: PortfolioCardProps) {
  const [imageError, setImageError] = useState(false);
  const showRealImage = Boolean(project.coverImage) && !imageError;
  const visualCount = project.gallery.length;

  return (
    <article className="group">
      <button
        type="button"
        onClick={() => onSelect(project)}
        className="w-full text-left block cursor-pointer focus-visible:outline-2 focus-visible:outline-[#C45308] rounded-xl"
      >
        <div
          className={`w-full overflow-hidden rounded-xl border border-[#E6E0D6] bg-[#ECE7DF] transition-transform duration-200 ease-out group-hover:-translate-y-0.5 ${
            large ? 'aspect-[16/10]' : 'aspect-[4/3]'
          }`}
        >
          {showRealImage ? (
            <img
              src={assetUrl(project.coverImage!)}
              alt={project.coverAlt}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setImageError(true)}
              className={`w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02] ${
                project.coverAlignTop ? 'object-top' : 'object-center'
              }`}
            />
          ) : (
            <PortfolioPlaceholder
              category={project.category}
              title={project.title}
              alt={project.coverAlt}
            />
          )}
        </div>

        <div className="pt-4 space-y-1.5">
          <div className="flex items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[#57534E]">
              <span className="font-medium text-[#C45308]">{project.category}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              {visualCount > 1 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{visualCount} visuals</span>
                </>
              )}
            </div>
            <ArrowUpRight
              aria-hidden="true"
              className="w-4 h-4 text-[#57534E] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#C45308]"
            />
          </div>

          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-[#1C1917] group-hover:text-[#C45308] transition-colors duration-150">
            {project.title}
          </h3>

          <p className="text-sm text-[#57534E] leading-relaxed line-clamp-2 max-w-2xl">
            {project.workDelivered}
          </p>
        </div>
      </button>
    </article>
  );
}
