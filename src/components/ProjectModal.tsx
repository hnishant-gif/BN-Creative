import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { PortfolioProject } from '../data/projects';
import { assetUrl } from '../lib/paths';
import { PortfolioPlaceholder } from './PortfolioPlaceholder';

interface ProjectModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onRequestQuote: (service: string) => void;
}

export function ProjectModal({
  project,
  onClose,
  onRequestQuote,
}: ProjectModalProps) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<number, boolean>>({});

  useEffect(() => {
    setActiveSlide(0);
    setFailedSlides({});
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const slidesCount = Math.max(1, project.gallery.length);
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight' && slidesCount > 1) {
        setActiveSlide((prev) => (prev + 1) % slidesCount);
      } else if (event.key === 'ArrowLeft' && slidesCount > 1) {
        setActiveSlide((prev) => (prev - 1 + slidesCount) % slidesCount);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const slides =
    project.gallery.length > 0
      ? project.gallery
      : [
          {
            src: project.coverImage,
            alt: project.coverAlt,
            caption: project.title,
            liveUrl: project.liveUrl,
          },
        ];

  const currentSlide = slides[activeSlide] || slides[0];
  const hasRealImage = Boolean(currentSlide.src) && !failedSlides[activeSlide];
  const slideLiveUrl = currentSlide.liveUrl || project.liveUrl;
  const isTall = Boolean(currentSlide.isTallLayout);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 backdrop-blur-xs p-3 sm:p-6 md:p-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border border-[#E6E0D6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-[#FAF8F5]/95 backdrop-blur-xs border-b border-[#E6E0D6]">
          <div className="flex items-center gap-2 text-xs text-[#57534E] truncate">
            <span className="font-semibold text-[#C45308]">{project.category}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E0D6] text-[#1C1917] hover:bg-[#F2EFE9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Visual gallery stage */}
        <div className="p-5 sm:p-8 space-y-6">
          <div className="space-y-4">
            <div
              className={`relative w-full rounded-xl border border-[#E6E0D6] bg-[#EFECE6] ${
                isTall
                  ? 'max-h-[62vh] overflow-y-auto'
                  : 'aspect-[16/10] overflow-hidden flex items-center justify-center'
              }`}
            >
              {hasRealImage ? (
                <img
                  src={assetUrl(currentSlide.src!)}
                  alt={currentSlide.alt}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setFailedSlides((prev) => ({ ...prev, [activeSlide]: true }))
                  }
                  className={
                    isTall
                      ? 'w-full h-auto block'
                      : 'w-full h-full object-contain bg-[#EFECE6]'
                  }
                />
              ) : (
                <PortfolioPlaceholder
                  category={project.category}
                  title={project.title}
                  alt={currentSlide.alt}
                  caption={currentSlide.caption}
                />
              )}

              {slides.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveSlide((prev) => (prev - 1 + slides.length) % slides.length)
                    }
                    aria-label="Previous project image"
                    className="sticky sm:absolute left-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FAF8F5]/95 hover:bg-white text-[#1C1917] border border-[#D8D0C4] shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveSlide((prev) => (prev + 1) % slides.length)}
                    aria-label="Next project image"
                    className="sticky sm:absolute right-3 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#FAF8F5]/95 hover:bg-white text-[#1C1917] border border-[#D8D0C4] shadow-sm transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            {/* Caption + live site link + counter */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-sm font-medium text-[#1C1917]">
                  {currentSlide.caption}
                </p>
                {slides.length > 1 && (
                  <p className="text-xs text-[#57534E] tabular-nums">
                    Visual {activeSlide + 1} of {slides.length}
                    {isTall ? ' · Scroll image to view full page layout' : ''}
                  </p>
                )}
              </div>

              {slideLiveUrl && (
                <a
                  href={slideLiveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#C45308] hover:text-[#A84405] transition-colors whitespace-nowrap shrink-0"
                >
                  <span>Visit Live Website</span>
                  <ExternalLink className="w-4 h-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Visual thumbnail strip for multi-image projects */}
            {slides.length > 1 && (
              <div
                className="flex items-center gap-2.5 overflow-x-auto pb-1"
                role="tablist"
                aria-label="Project gallery visuals"
              >
                {slides.map((slide, idx) => {
                  const isActive = idx === activeSlide;
                  return (
                    <button
                      key={idx}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      aria-label={`View visual ${idx + 1}: ${slide.caption}`}
                      onClick={() => setActiveSlide(idx)}
                      className={`relative w-20 h-14 rounded-lg overflow-hidden border shrink-0 transition-all cursor-pointer ${
                        isActive
                          ? 'border-[#C45308] ring-2 ring-[#C45308]/30'
                          : 'border-[#D8D0C4] opacity-75 hover:opacity-100'
                      }`}
                    >
                      {slide.src && !failedSlides[idx] ? (
                        <img
                          src={assetUrl(slide.src)}
                          alt=""
                          aria-hidden="true"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="w-full h-full object-cover object-top"
                        />
                      ) : (
                        <span className="w-full h-full flex items-center justify-center bg-[#ECE7DF] text-xs text-[#57534E] tabular-nums">
                          {String(idx + 1).padStart(2, '0')}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Editorial project breakdown */}
          <div className="pt-5 border-t border-[#E6E0D6] grid grid-cols-1 lg:grid-cols-12 gap-8">
            <div className="lg:col-span-8 space-y-6">
              <h2
                id="project-modal-title"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#1C1917] text-balance"
              >
                {project.title}
              </h2>

              <div className="space-y-2">
                <h3 className="font-display text-sm font-semibold text-[#1C1917]">
                  Project Brief
                </h3>
                <p className="text-base text-[#44403C] leading-relaxed">
                  {project.brief}
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="font-display text-sm font-semibold text-[#1C1917]">
                  Work Delivered
                </h3>
                <p className="text-base text-[#44403C] leading-relaxed">
                  {project.workDelivered}
                </p>
              </div>
            </div>

            <aside className="lg:col-span-4 space-y-6 lg:border-l lg:border-[#E6E0D6] lg:pl-8">
              <div className="space-y-3">
                <h3 className="font-display text-sm font-semibold text-[#1C1917]">
                  Deliverables
                </h3>
                <ul className="space-y-2 text-sm text-[#44403C]">
                  {project.deliverables.map((item) => (
                    <li
                      key={item}
                      className="pb-2 border-b border-[#E6E0D6]/70 last:border-b-0 last:pb-0"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 space-y-3">
                <button
                  type="button"
                  onClick={() => {
                    const service = project.inquiryService;
                    onClose();
                    onRequestQuote(service);
                  }}
                  className="w-full py-3 px-5 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] rounded-lg transition-colors duration-150 cursor-pointer"
                >
                  Request a Similar Project
                </button>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </div>
  );
}
