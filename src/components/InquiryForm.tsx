import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2 } from 'lucide-react';
import {
  BUDGET_OPTIONS,
  CONTACT_CONFIG,
  INQUIRY_SERVICE_OPTIONS,
  getWhatsAppUrl,
} from '../data/siteConfig';

interface InquiryFormProps {
  defaultService?: string;
  compact?: boolean;
  onSuccess?: () => void;
}

interface FormState {
  name: string;
  businessName: string;
  contact: string;
  service: string;
  budget: string;
  details: string;
  website: string; // Honeypot field
}

interface SubmitResult {
  referenceId: string;
  name: string;
  service: string;
}

function isValidEmailOrPhone(value: string): boolean {
  const trimmed = value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const digits = trimmed.replace(/[\s\-()+.]/g, '');
  const phoneRegex = /^\d{7,15}$/;
  return emailRegex.test(trimmed) || phoneRegex.test(digits);
}

function isHttpsUrl(url: string): boolean {
  try {
    return new URL(url).protocol === 'https:';
  } catch {
    return false;
  }
}

export function InquiryForm({
  defaultService = '',
  compact = false,
}: InquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    name: '',
    businessName: '',
    contact: '',
    service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
    budget: '',
    details: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [showStaticWhatsAppFallback, setShowStaticWhatsAppFallback] = useState(false);
  const [submitted, setSubmitted] = useState<SubmitResult | null>(null);

  useEffect(() => {
    if (defaultService) {
      setForm((prev) => ({ ...prev, service: defaultService }));
    }
  }, [defaultService]);

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};

    if (form.name.trim().length < 2) {
      errors.name = 'Please enter your name.';
    }
    if (form.businessName.trim().length < 2) {
      errors.businessName = 'Please enter your business or organisation name.';
    }
    if (!isValidEmailOrPhone(form.contact)) {
      errors.contact = 'Enter a valid email address or WhatsApp phone number.';
    }
    if (!form.service) {
      errors.service = 'Please select the service you need.';
    }
    if (form.details.trim().length < 10) {
      errors.details =
        'Please share a brief overview of your project (at least 10 characters).';
    }

    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleChange = (field: keyof FormState, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (fieldErrors[field]) {
      setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitError) {
      setSubmitError(null);
      setShowStaticWhatsAppFallback(false);
    }
  };

  const buildPrefilledWhatsAppInquiry = (): string => {
    const lines = [
      'Hi BN Creative, I’d like to discuss a project.',
      '',
      `Name: ${form.name.trim()}`,
      `Business: ${form.businessName.trim()}`,
      `Contact: ${form.contact.trim()}`,
      `Service: ${form.service}`,
      ...(form.budget ? [`Budget: ${form.budget}`] : []),
      `Details: ${form.details.trim()}`,
    ];
    return getWhatsAppUrl(lines.join('\n'));
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitError(null);
    setShowStaticWhatsAppFallback(false);

    if (!validate()) return;

    const payload = {
      name: form.name.trim(),
      businessName: form.businessName.trim(),
      contact: form.contact.trim(),
      service: form.service,
      budget: form.budget.trim(),
      details: form.details.trim(),
      website: form.website,
    };

    const customStaticEndpoint = CONTACT_CONFIG.staticFormEndpoint;
    const useCustomEndpoint = Boolean(
      customStaticEndpoint && isHttpsUrl(customStaticEndpoint)
    );

    setSubmitting(true);
    try {
      const targetUrl = useCustomEndpoint ? customStaticEndpoint : '/api/inquiry';
      const response = await fetch(targetUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (useCustomEndpoint) {
        if (!response.ok) {
          setSubmitError(
            'Unable to send your inquiry right now. Please try again or reach us directly on WhatsApp.'
          );
          setShowStaticWhatsAppFallback(true);
          return;
        }
        setSubmitted({
          referenceId: `BN-${Date.now().toString(36).slice(-5).toUpperCase()}`,
          name: payload.name,
          service: payload.service,
        });
        return;
      }

      // If hosted on pure static GitHub Pages without VITE_FORM_ENDPOINT configured,
      // /api/inquiry returns 404 or 405; never show a fake success state.
      if (response.status === 404 || response.status === 405) {
        setSubmitError(
          'Online email form delivery is not connected on this static host yet. You can send your filled inquiry directly to our WhatsApp in one tap.'
        );
        setShowStaticWhatsAppFallback(true);
        return;
      }

      const data = (await response.json().catch(() => null)) as
        | { ok?: boolean; referenceId?: string; error?: string }
        | null;

      if (!response.ok || !data?.ok || !data.referenceId) {
        setSubmitError(
          data?.error ||
            'Something went wrong while sending your inquiry. Please try again or reach us on WhatsApp.'
        );
        setShowStaticWhatsAppFallback(true);
        return;
      }

      // Only show confirmation after verified backend acceptance
      setSubmitted({
        referenceId: data.referenceId,
        name: payload.name,
        service: payload.service,
      });
    } catch {
      setSubmitError(
        'Could not reach the form server right now. You can send your details directly on WhatsApp below.'
      );
      setShowStaticWhatsAppFallback(true);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(null);
    setSubmitError(null);
    setShowStaticWhatsAppFallback(false);
    setFieldErrors({});
    setForm({
      name: '',
      businessName: '',
      contact: '',
      service: defaultService || INQUIRY_SERVICE_OPTIONS[0],
      budget: '',
      details: '',
      website: '',
    });
  };

  if (submitted) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="rounded-xl border border-[#E6E0D6] bg-white p-6 sm:p-8 space-y-5"
      >
        <div className="flex items-start gap-3.5">
          <CheckCircle2
            aria-hidden="true"
            className="w-6 h-6 text-[#15803D] shrink-0 mt-0.5"
          />
          <div className="space-y-1.5">
            <h3 className="font-display text-xl font-bold text-[#1C1917]">
              Inquiry Received
            </h3>
            <p className="text-sm text-[#44403C] leading-relaxed">
              Thank you, {submitted.name}. Your inquiry for{' '}
              <span className="font-medium text-[#1C1917]">{submitted.service}</span>{' '}
              has been submitted successfully to BN Creative in Surat.
            </p>
            <p className="text-xs text-[#57534E] tabular-nums pt-1">
              Reference ID: {submitted.referenceId}
            </p>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E6E0D6] flex flex-wrap items-center gap-3">
          <a
            href={getWhatsAppUrl(
              `Hi BN Creative, I just sent inquiry ${submitted.referenceId} for ${submitted.service} and would love to discuss it.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors duration-150"
          >
            Follow Up on WhatsApp
          </a>
          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center justify-center px-4 py-2.5 text-sm font-medium text-[#1C1917] border border-[#E6E0D6] hover:bg-[#F2EFE9] rounded-lg transition-colors duration-150 cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? 'space-y-4' : 'space-y-5'}
    >
      {/* Invisible honeypot field for automated spam filtering */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="inquiry-website">Website</label>
        <input
          id="inquiry-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => handleChange('website', e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="p-4 rounded-lg border border-[#DC2626]/30 bg-[#FEF2F2] text-sm text-[#991B1B] space-y-3"
        >
          <div className="flex items-start gap-3">
            <AlertCircle
              aria-hidden="true"
              className="w-5 h-5 shrink-0 mt-0.5 text-[#DC2626]"
            />
            <span>{submitError}</span>
          </div>
          {showStaticWhatsAppFallback && (
            <div className="pl-8">
              <a
                href={buildPrefilledWhatsAppInquiry()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-4 py-2 text-xs font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-md transition-colors"
              >
                Send This Inquiry on WhatsApp
              </a>
            </div>
          )}
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-name"
            className="block text-sm font-medium text-[#1C1917]"
          >
            Your Name <span className="text-[#C45308]">*</span>
          </label>
          <input
            id="inquiry-name"
            name="name"
            type="text"
            required
            autoComplete="name"
            placeholder="e.g. Rohan Patel"
            value={form.name}
            onChange={(e) => handleChange('name', e.target.value)}
            aria-invalid={Boolean(fieldErrors.name)}
            className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg placeholder:text-[#8C857B] focus:border-[#C45308] focus:outline-none transition-colors"
          />
          {fieldErrors.name && (
            <p className="text-xs text-[#B91C1C]">{fieldErrors.name}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-business"
            className="block text-sm font-medium text-[#1C1917]"
          >
            Business Name <span className="text-[#C45308]">*</span>
          </label>
          <input
            id="inquiry-business"
            name="businessName"
            type="text"
            required
            autoComplete="organization"
            placeholder="e.g. Surat Looms Co."
            value={form.businessName}
            onChange={(e) => handleChange('businessName', e.target.value)}
            aria-invalid={Boolean(fieldErrors.businessName)}
            className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg placeholder:text-[#8C857B] focus:border-[#C45308] focus:outline-none transition-colors"
          />
          {fieldErrors.businessName && (
            <p className="text-xs text-[#B91C1C]">{fieldErrors.businessName}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-contact"
            className="block text-sm font-medium text-[#1C1917]"
          >
            Email or WhatsApp Number <span className="text-[#C45308]">*</span>
          </label>
          <input
            id="inquiry-contact"
            name="contact"
            type="text"
            required
            placeholder="name@company.com or +91 90..."
            value={form.contact}
            onChange={(e) => handleChange('contact', e.target.value)}
            aria-invalid={Boolean(fieldErrors.contact)}
            className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg placeholder:text-[#8C857B] focus:border-[#C45308] focus:outline-none transition-colors"
          />
          {fieldErrors.contact && (
            <p className="text-xs text-[#B91C1C]">{fieldErrors.contact}</p>
          )}
        </div>

        <div className="space-y-1.5">
          <label
            htmlFor="inquiry-service"
            className="block text-sm font-medium text-[#1C1917]"
          >
            Service Required <span className="text-[#C45308]">*</span>
          </label>
          <select
            id="inquiry-service"
            name="service"
            required
            value={form.service}
            onChange={(e) => handleChange('service', e.target.value)}
            aria-invalid={Boolean(fieldErrors.service)}
            className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg focus:border-[#C45308] focus:outline-none transition-colors"
          >
            {INQUIRY_SERVICE_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          {fieldErrors.service && (
            <p className="text-xs text-[#B91C1C]">{fieldErrors.service}</p>
          )}
        </div>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-budget"
          className="block text-sm font-medium text-[#1C1917]"
        >
          Estimated Budget{' '}
          <span className="text-[#6E6860] font-normal">(Optional)</span>
        </label>
        <select
          id="inquiry-budget"
          name="budget"
          value={form.budget}
          onChange={(e) => handleChange('budget', e.target.value)}
          className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg focus:border-[#C45308] focus:outline-none transition-colors"
        >
          <option value="">Select a range (optional)</option>
          {BUDGET_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1.5">
        <label
          htmlFor="inquiry-details"
          className="block text-sm font-medium text-[#1C1917]"
        >
          Project Details <span className="text-[#C45308]">*</span>
        </label>
        <textarea
          id="inquiry-details"
          name="details"
          required
          rows={compact ? 4 : 5}
          placeholder="Tell us about your business, what you need designed or built, and your expected timeline."
          value={form.details}
          onChange={(e) => handleChange('details', e.target.value)}
          aria-invalid={Boolean(fieldErrors.details)}
          className="w-full px-3.5 py-2.5 text-sm text-[#1C1917] bg-white border border-[#D8D0C4] rounded-lg placeholder:text-[#8C857B] focus:border-[#C45308] focus:outline-none transition-colors resize-y"
        />
        {fieldErrors.details && (
          <p className="text-xs text-[#B91C1C]">{fieldErrors.details}</p>
        )}
      </div>

      <div className="pt-1 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-white bg-[#C45308] hover:bg-[#A84405] disabled:opacity-60 rounded-lg transition-colors duration-150 whitespace-nowrap cursor-pointer"
        >
          {submitting && <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />}
          {submitting ? 'Sending Inquiry...' : 'Submit Inquiry'}
        </button>

        <p className="text-xs text-[#57534E]">
          Prefer a quick chat?{' '}
          <a
            href={getWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#C45308] font-medium hover:underline"
          >
            Message us on WhatsApp
          </a>
        </p>
      </div>
    </form>
  );
}
