import { MessageCircle } from 'lucide-react';
import { InquiryForm } from '../components/InquiryForm';
import {
  STUDIO_INFO,
  getConfiguredEmail,
  getConfiguredPhone,
  getConfiguredSocialLinks,
  getWhatsAppUrl,
} from '../data/siteConfig';
import { usePageMeta } from '../hooks/usePageMeta';

interface ContactPageProps {
  defaultService?: string;
}

export function ContactPage({ defaultService }: ContactPageProps) {
  usePageMeta(
    'Contact & Quote | BN Creative Studio in Surat, Gujarat',
    'Start a branding, print, packaging, or website project with BN Creative in Surat, Gujarat. Send an inquiry or chat directly on WhatsApp.'
  );

  const email = getConfiguredEmail();
  const phone = getConfiguredPhone();
  const socials = getConfiguredSocialLinks();
  const whatsappUrl = getWhatsAppUrl();

  return (
    <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-14 pb-24 md:pt-20 md:pb-28">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        {/* Left column: Surat studio details & configured channels */}
        <div className="lg:col-span-5 space-y-10">
          <div className="space-y-4">
            <p className="text-sm font-medium text-[#C45308]">Contact</p>
            <h1 className="font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#1C1917] leading-[1.08] text-balance">
              Let’s discuss your project
            </h1>
            <p className="text-base text-[#44403C] leading-relaxed">
              Based in Surat, Gujarat, we work with businesses across the city
              and remotely across India. Share your requirements in the form and
              we will get back to you with next steps.
            </p>
          </div>

          <div className="space-y-6 pt-6 border-t border-[#E6E0D6]">
            <div>
              <h2 className="text-xs font-semibold text-[#57534E] mb-1.5">
                Studio Address
              </h2>
              <p className="text-base font-medium text-[#1C1917] leading-relaxed">
                {STUDIO_INFO.streetAddress}
              </p>
              <p className="text-sm text-[#57534E] mt-1">
                Established {STUDIO_INFO.established}
              </p>
            </div>

            {email && (
              <div>
                <h2 className="text-xs font-semibold text-[#57534E] mb-1.5">
                  Email
                </h2>
                <a
                  href={`mailto:${email}`}
                  className="text-base font-medium text-[#1C1917] hover:text-[#C45308] transition-colors"
                >
                  {email}
                </a>
              </div>
            )}

            {phone && (
              <div>
                <h2 className="text-xs font-semibold text-[#57534E] mb-1.5">
                  Phone
                </h2>
                <a
                  href={phone.href}
                  className="text-base font-medium text-[#1C1917] hover:text-[#C45308] transition-colors tabular-nums"
                >
                  {phone.display}
                </a>
              </div>
            )}

            {socials.length > 0 && (
              <div>
                <h2 className="text-xs font-semibold text-[#57534E] mb-2">
                  Social Profiles
                </h2>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  {socials.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-medium text-[#1C1917] hover:text-[#C45308] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              </div>
            )}

            <div className="pt-2">
              <div className="rounded-xl bg-[#F2EFE9] border border-[#E6E0D6] p-6 space-y-3">
                <h2 className="font-display text-lg font-bold text-[#1C1917]">
                  Prefer WhatsApp?
                </h2>
                <p className="text-sm text-[#44403C] leading-relaxed">
                  Message us directly with a quick note about your branding,
                  print, packaging, or website requirement.
                </p>
                <div className="pt-1">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1C1917] hover:bg-[#332E2A] rounded-lg transition-colors"
                  >
                    <MessageCircle
                      aria-hidden="true"
                      className="w-4 h-4 text-[#F28123]"
                    />
                    <span>Chat on WhatsApp</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Full inquiry form */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl bg-white border border-[#E6E0D6] p-6 sm:p-10 space-y-6">
            <div className="space-y-1.5">
              <h2 className="font-display text-2xl font-bold tracking-tight text-[#1C1917]">
                Project Inquiry Form
              </h2>
              <p className="text-sm text-[#57534E]">
                Fill in the details below. Budget is optional.
              </p>
            </div>

            <InquiryForm defaultService={defaultService} />
          </div>
        </div>
      </div>
    </section>
  );
}
