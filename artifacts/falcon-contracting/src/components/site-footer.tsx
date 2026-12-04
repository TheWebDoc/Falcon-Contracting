import { Link } from 'wouter';
import { Mail, MapPin, Phone, ShieldCheck } from 'lucide-react';
import falconWordmark from '@assets/falcon-contracting-full-wordmark.webp';
import { email, emailHref, phone, phoneHref, trackFalconEvent } from '@/lib/falcon';
import { EstimateLink } from '@/components/falcon-ui';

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
          {/* Instagram, Facebook and Google Business Profile links intentionally omitted until verified URLs are supplied. */}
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
