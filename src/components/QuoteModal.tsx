import { useEffect } from 'react';
import { X } from 'lucide-react';
import { InquiryForm } from './InquiryForm';
import { STUDIO_INFO } from '../data/siteConfig';

interface QuoteModalProps {
  open: boolean;
  defaultService?: string;
  onClose: () => void;
}

export function QuoteModal({ open, defaultService, onClose }: QuoteModalProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="quote-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/70 backdrop-blur-xs p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto bg-[#FAF8F5] rounded-2xl border border-[#E6E0D6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-start justify-between gap-4 px-6 sm:px-8 py-5 bg-[#FAF8F5] border-b border-[#E6E0D6]">
          <div className="space-y-1">
            <h2
              id="quote-modal-title"
              className="font-display text-2xl font-bold tracking-tight text-[#1C1917]"
            >
              Get a Project Quote
            </h2>
            <p className="text-sm text-[#57534E]">
              Share your requirements with {STUDIO_INFO.name} in {STUDIO_INFO.city}.
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close quote form"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#E6E0D6] text-[#1C1917] hover:bg-[#F2EFE9] transition-colors shrink-0 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <InquiryForm defaultService={defaultService} compact />
        </div>
      </div>
    </div>
  );
}
