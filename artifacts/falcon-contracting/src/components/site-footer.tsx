import { Link } from 'wouter';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import falconWordmark from '@assets/falcon-contracting-full-wordmark.webp';
import { email, emailHref, phone, phoneHref, socialLinks, trackFalconEvent } from '@/lib/falcon';
import { EstimateLink } from '@/components/falcon-ui';

function SocialIcon({ kind }: { kind: (typeof socialLinks)[number]['key'] }) {
  switch (kind) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
          <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
        </svg>
      );
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002ZM7 8.48H3V21h4V8.48Zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68Z" />
        </svg>
      );
    case 'google':
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-4 w-4" aria-hidden="true">
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 3.81-3.5 5.44-6.5 5.44C8.36 19.27 5 16.25 5 12c0-4.1 3.2-7.27 7.2-7.27 3.09 0 4.9 1.97 4.9 1.97L19 4.72S16.56 2 12.1 2C6.42 2 2.03 6.8 2.03 12c0 5.05 4.13 10 10.22 10 5.35 0 9.25-3.67 9.25-9.09 0-1.15-.15-1.81-.15-1.81Z" />
        </svg>
      );
  }
}

const serviceLinks = [
  { href: '/services/home-renovations', label: 'Home Renovations' },
  { href: '/services/basement-development', label: 'Basement Development' },
  { href: '/services/secondary-suites', label: 'Legal Secondary Suites' },
  { href: '/services/garages', label: 'Detached Garages' },
  { href: '/services/landscaping', label: 'Landscaping & Outdoor Living' },
];

const quickLinks = [
  { href: '/about', label: 'About Us' },
  { href: '/gallery', label: 'Our Projects' },
  { href: '/service-areas', label: 'Service Areas' },
  { href: '/blog', label: 'Resources' },
  { href: '/contact', label: 'Contact Us' },
  { href: '/#reviews', label: 'Customer Reviews' },
];

const heading = 'mb-6 font-mono-brand text-[11px] font-bold uppercase tracking-[.18em] text-[hsl(var(--primary))]';
const linkCls = 'f-focus f-link-gold w-fit text-[14px] text-[hsl(0_0%_78%)] transition-colors hover:text-[hsl(var(--primary))]';

export function SiteFooter() {
  return (
    <footer className="border-t-2 border-[hsl(var(--primary))] bg-[hsl(0_0%_4%)] text-[hsl(42_20%_92%)]">
      <div className="container-wide grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-4 lg:gap-10 lg:py-20">
        <div>
          <p className={heading}>About Falcon</p>
          <img src={falconWordmark} alt="Falcon Contracting Inc. logo" width="1000" height="343" loading="lazy" className="mb-6 h-auto w-52 max-w-full object-contain object-left" data-testid="img-footer-logo" />
          <p className="text-[14px] leading-7 text-[hsl(0_0%_70%)]">Calgary’s trusted general contracting and home improvement company, delivering quality craftsmanship and professional project management.</p>
          <ul className="mt-5 grid gap-2 text-[13px] font-semibold">
            <li className="flex items-center gap-2"><ShieldCheck size={15} className="text-[hsl(var(--primary))]" aria-hidden="true" />Licensed &amp; Fully Insured</li>
            <li className="flex items-center gap-2"><ShieldCheck size={15} className="text-[hsl(var(--primary))]" aria-hidden="true" />3-Year Workmanship Warranty</li>
          </ul>
          <div className="mt-6 flex items-center gap-2.5" aria-label="Falcon Contracting Inc. social media">
            {socialLinks.map((social) => (
              <a
                key={social.key}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackFalconEvent('social_click', { platform: social.key, location: 'footer' })}
                aria-label={`Falcon Contracting Inc. on ${social.label}`}
                title={social.label}
                data-testid={`link-footer-social-${social.key}`}
                className="f-focus flex h-9 w-9 items-center justify-center border border-[hsl(0_0%_22%)] bg-[hsl(0_0%_9%)] text-[hsl(0_0%_80%)] transition-colors hover:border-[hsl(var(--primary))] hover:bg-[hsl(var(--primary))] hover:text-[hsl(0_0%_6%)]"
              >
                <SocialIcon kind={social.key} />
              </a>
            ))}
          </div>
        </div>
        <div>
          <p className={heading}>Our Services</p>
          <ul className="grid gap-3.5">
            {serviceLinks.map((l) => <li key={l.href}><Link href={l.href} className={linkCls} data-testid={`link-footer-${l.href.split('/').pop()}`}>{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className={heading}>Quick Links</p>
          <ul className="grid gap-3.5">
            {quickLinks.map((l) => <li key={l.href}><Link href={l.href} className={linkCls} data-testid={`link-footer-quick-${l.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{l.label}</Link></li>)}
          </ul>
        </div>
        <div>
          <p className={heading}>Contact Us</p>
          <div className="grid gap-4 text-[14px]">
            <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'footer' })} className="f-focus flex items-center gap-3 text-lg font-bold hover:text-[hsl(var(--primary))]" data-testid="link-footer-phone"><Phone size={17} className="text-[hsl(var(--primary))]" />{phone}</a>
            <a href={emailHref} onClick={() => trackFalconEvent('email_click', { location: 'footer' })} className="f-focus flex items-center gap-3 break-all hover:text-[hsl(var(--primary))]" data-testid="link-footer-email"><Mail size={17} className="shrink-0 text-[hsl(var(--primary))]" />{email}</a>
            <p className="flex items-center gap-3 text-[hsl(0_0%_70%)]"><MapPin size={17} className="shrink-0 text-[hsl(var(--primary))]" />Calgary, Alberta</p>
            <EstimateLink location="footer" className="f-btn f-btn-gold mt-3 w-full sm:w-fit" testId="button-footer-estimate">Get a Free Estimate</EstimateLink>
          </div>
        </div>
      </div>
      <div className="border-t border-[hsl(0_0%_14%)]">
        <div className="container-wide flex flex-col gap-3 py-6 text-[12px] text-[hsl(0_0%_58%)] sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} Falcon Contracting Inc. All rights reserved.</span>
          {/* Privacy Policy and Terms of Use links will be added once owner-approved legal pages exist. */}
          <Link href="/sitemap" className="f-focus hover:text-[hsl(var(--primary))]" data-testid="link-footer-sitemap">HTML Sitemap</Link>
        </div>
      </div>
    </footer>
  );
}
