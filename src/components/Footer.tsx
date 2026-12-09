import {
  STUDIO_INFO,
  getConfiguredEmail,
  getConfiguredPhone,
  getConfiguredSocialLinks,
  getWhatsAppUrl,
} from '../data/siteConfig';
import { buildFullRoutePath } from '../lib/paths';
import type { PageRoute } from './Header';

interface FooterProps {
  onNavigate: (path: PageRoute) => void;
  onOpenQuote: (preselectedService?: string) => void;
}

const FOOTER_LINKS: Array<{ label: string; path: PageRoute }> = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Portfolio', path: '/portfolio' },
  { label: 'Contact', path: '/contact' },
];

export function Footer({ onNavigate, onOpenQuote }: FooterProps) {
  const email = getConfiguredEmail();
  const phone = getConfiguredPhone();
  const socials = getConfiguredSocialLinks();
  const whatsappUrl = getWhatsAppUrl();
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (event: React.MouseEvent<HTMLAnchorElement>, path: PageRoute) => {
    event.preventDefault();
    onNavigate(path);
  };

  return (
    <footer className="bg-[#1C1917] text-[#FAF8F5] border-t border-[#2C2825]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
          {/* Brand identity column */}
          <div className="md:col-span-5 space-y-5">
            <a
              href={buildFullRoutePath('/')}
              onClick={(e) => handleLinkClick(e, '/')}
              className="inline-flex items-center gap-4 group"
              aria-label={`${STUDIO_INFO.name} — Home`}
            >
              <img
                src={STUDIO_INFO.logoSrc}
                alt={STUDIO_INFO.logoAlt}
                referrerPolicy="no-referrer"
                className="h-12 w-auto object-contain shrink-0"
              />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {STUDIO_INFO.name}
                </p>
                <p className="text-sm text-[#D6D0C8]">
                  {STUDIO_INFO.tagline}
                </p>
              </div>
            </a>

            <div className="text-sm text-[#B8B1A8] space-y-1 pt-1">
              <p>{STUDIO_INFO.fullLocation}</p>
              <p>Established {STUDIO_INFO.established}</p>
            </div>
          </div>

          {/* Navigation column */}
          <div className="md:col-span-3 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Navigation
            </h2>
            <ul className="space-y-2.5 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.path}>
                  <a
                    href={buildFullRoutePath(link.path)}
                    onClick={(e) => handleLinkClick(e, link.path)}
                    className="text-[#C7C0B7] hover:text-[#F28123] transition-colors duration-150"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact & configured social links column */}
          <div className="md:col-span-4 space-y-4">
            <h2 className="font-display text-sm font-semibold text-white tracking-wide">
              Start a Conversation
            </h2>
            <div className="flex flex-col items-start gap-2.5 text-sm">
              <button
                type="button"
                onClick={() => onOpenQuote()}
                className="text-[#F28123] hover:text-[#FFA352] font-semibold transition-colors duration-150 cursor-pointer"
              >
                Get a Project Quote
              </button>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#C7C0B7] hover:text-white transition-colors duration-150"
              >
                Chat on WhatsApp
              </a>

              {email && (
                <a
                  href={`mailto:${email}`}
                  className="text-[#C7C0B7] hover:text-white transition-colors duration-150"
                >
                  {email}
                </a>
              )}

              {phone && (
                <a
                  href={phone.href}
                  className="text-[#C7C0B7] hover:text-white transition-colors duration-150"
                >
                  {phone.display}
                </a>
              )}
            </div>

            {socials.length > 0 && (
              <div className="pt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
                {socials.map((social) => (
                  <a
                    key={social.label}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#C7C0B7] hover:text-[#F28123] transition-colors duration-150"
                  >
                    {social.label}
                  </a>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="mt-14 pt-8 border-t border-[#2E2A27] flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#A39C93]">
          <p>
            © {currentYear} {STUDIO_INFO.name}. {STUDIO_INFO.tagline}.
          </p>
          <p>{STUDIO_INFO.fullLocation}</p>
        </div>
      </div>
    </footer>
  );
}
