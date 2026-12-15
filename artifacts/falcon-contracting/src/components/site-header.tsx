import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'wouter';
import { ArrowRight, ArrowUpRight, ChevronDown, Menu, Phone, X } from 'lucide-react';
import falconLogo from '@assets/falcon-contracting-full-wordmark.webp';
import { divisions } from '@/data/serviceHierarchy';
import { phone, phoneHref, trackFalconEvent } from '@/lib/falcon';
import { EstimateLink } from '@/components/falcon-ui';

const navLinks = [
  { href: '/gallery', label: 'Our Projects', id: 'gallery' },
  { href: '/about', label: 'About Us', id: 'about' },
  { href: '/blog', label: 'Resources', id: 'blog' },
  { href: '/contact', label: 'Contact Us', id: 'contact' },
];

export function SiteHeader() {
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [mobileServices, setMobileServices] = useState(false);
  const [mobileDivision, setMobileDivision] = useState<string | null>(null);
  const megaBtn = useRef<HTMLButtonElement>(null);
  const megaWrap = useRef<HTMLDivElement>(null);
  const mobileBtn = useRef<HTMLButtonElement>(null);
  const hoverTimer = useRef<number | undefined>(undefined);

  useEffect(() => {
    setMobileOpen(false); setMegaOpen(false); setMobileServices(false); setMobileDivision(null);
  }, [location]);

  useEffect(() => {
    if (!megaOpen && !mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (megaOpen) { setMegaOpen(false); megaBtn.current?.focus(); }
      if (mobileOpen) { setMobileOpen(false); mobileBtn.current?.focus(); }
    };
    const onDown = (e: PointerEvent) => {
      if (megaOpen && megaWrap.current && !megaWrap.current.contains(e.target as Node)) setMegaOpen(false);
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => { document.removeEventListener('keydown', onKey); document.removeEventListener('pointerdown', onDown); };
  }, [megaOpen, mobileOpen]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  const openSoon = (v: boolean) => {
    window.clearTimeout(hoverTimer.current);
    hoverTimer.current = window.setTimeout(() => setMegaOpen(v), v ? 60 : 160);
  };
  const isActive = (href: string) => location === href || location.startsWith(`${href}/`);
  const servicesActive = location === '/services' || location.startsWith('/services/');

  return (
    <header onClick={(event) => {
      if (event.target instanceof Element && event.target.closest('a[href]')) {
        setMobileOpen(false);
        setMegaOpen(false);
      }
    }} className="sticky top-0 z-40 border-b border-[hsl(var(--primary)/.35)] bg-[hsl(0_0%_5%/.96)] text-[hsl(42_20%_92%)] backdrop-blur-lg">
      <a href="#main-content" onClick={(event) => {
        const main = document.querySelector('main');
        if (main) { event.preventDefault(); main.setAttribute('tabindex', '-1'); main.focus(); main.scrollIntoView(); }
      }} className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-[hsl(var(--primary))] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-black">Skip to content</a>
      <div className="container-wide flex h-[76px] items-center justify-between gap-4 xl:h-[var(--header-h)]">
        <Link href="/" onClick={() => window.scrollTo({ top: 0, left: 0, behavior: 'auto' })} className="f-focus flex shrink-0 items-center" aria-label="Falcon Contracting Inc. homepage" data-testid="link-header-logo">
          <img src={falconLogo} alt="Falcon Contracting Inc. logo" width="1000" height="343" className="h-[40px] w-auto object-contain sm:h-[46px] xl:h-[54px]" data-testid="img-header-logo" />
        </Link>

        <nav className="hidden items-center gap-1 xl:flex" aria-label="Primary navigation">
          <div ref={megaWrap} className="relative" onMouseEnter={() => openSoon(true)} onMouseLeave={() => openSoon(false)}>
            <button ref={megaBtn} type="button" onClick={() => setMegaOpen((v) => !v)} aria-expanded={megaOpen} aria-controls="mega-services" className={`f-focus relative inline-flex items-center gap-1.5 px-4 py-3 text-[13px] font-semibold tracking-wide transition-colors hover:text-[hsl(var(--primary))] ${megaOpen || servicesActive ? 'text-[hsl(var(--primary))]' : ''}`} data-testid="button-nav-services">
              Services <ChevronDown size={14} className={`transition-transform duration-200 ${megaOpen ? 'rotate-180' : ''}`} />
            </button>
            {megaOpen && (
              <div id="mega-services" className="f-menu-enter fixed inset-x-0 top-[var(--header-h)] z-50 border-y border-[hsl(var(--primary)/.45)] bg-[hsl(0_0%_6%)] shadow-[0_30px_60px_-30px_rgba(0,0,0,.8)]" data-testid="menu-services-dropdown">
                <div className="container-wide grid grid-cols-4 gap-0 py-8">
                  {divisions.map((d, i) => (
                    <div key={d.key} className={`px-6 ${i > 0 ? 'border-l border-[hsl(0_0%_18%)]' : 'pl-0'}`}>
                      <p className="font-mono-brand text-[10px] tracking-[.18em] text-[hsl(0_0%_55%)]">0{i + 1}</p>
                      <Link href={d.href} className="f-focus group mt-2 flex items-center justify-between gap-2 border-b border-[hsl(var(--primary)/.5)] pb-3 font-display text-[17px] font-bold text-[hsl(var(--primary))]" data-testid={`link-mega-${d.key}`}>
                        {d.label}<ArrowUpRight size={15} className="shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                      </Link>
                      <ul className="mt-3 grid gap-0.5">
                        {d.services.map((s) => (
                          <li key={s.label}>
                            <Link href={s.href} className="f-focus block py-1.5 text-[14px] text-[hsl(0_0%_80%)] transition-colors hover:text-[hsl(var(--primary))]" data-testid={`link-mega-${s.slug}-${s.label.toLowerCase().replace(/[^a-z]+/g, '-')}`}>{s.label}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <div className="border-t border-[hsl(0_0%_16%)]">
                  <div className="container-wide flex items-center justify-between py-4">
                    <Link href="/services" className="f-focus inline-flex items-center gap-2 text-[12px] font-bold uppercase tracking-[.15em] text-[hsl(42_20%_92%)] hover:text-[hsl(var(--primary))]" data-testid="link-mega-all-services">View All Services <ArrowRight size={14} /></Link>
                    <EstimateLink location="mega_menu" className="f-btn f-btn-gold !min-h-0 !py-3" testId="button-mega-estimate">Get a Free Estimate</EstimateLink>
                  </div>
                </div>
              </div>
            )}
          </div>
          {navLinks.map((l) => (
            <Link key={l.href} href={l.href} aria-current={isActive(l.href) ? 'page' : undefined} className={`f-focus px-4 py-3 text-[13px] font-semibold tracking-wide transition-colors hover:text-[hsl(var(--primary))] ${isActive(l.href) ? 'text-[hsl(var(--primary))]' : ''}`} data-testid={`link-nav-${l.id}`}>{l.label}</Link>
          ))}
        </nav>

        <div className="flex items-center gap-3 sm:gap-5">
          <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'header' })} className="f-focus hidden items-center gap-2 text-sm font-bold tracking-wider transition-colors hover:text-[hsl(var(--primary))] lg:flex" data-testid="link-header-phone"><Phone size={15} className="text-[hsl(var(--primary))]" />{phone}</a>
          <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'header_mobile' })} className="f-focus flex h-11 w-11 items-center justify-center border border-[hsl(var(--primary)/.5)] text-[hsl(var(--primary))] lg:hidden" aria-label={`Call ${phone}`} data-testid="link-header-phone-mobile"><Phone size={17} /></a>
          <div className="hidden md:block">
            <EstimateLink location="header" className="f-btn f-btn-gold !min-h-0 !px-5 !py-3" testId="button-header-quote">Get a Free Estimate</EstimateLink>
          </div>
          <button ref={mobileBtn} type="button" onClick={() => setMobileOpen((v) => !v)} className="f-focus flex h-11 w-11 items-center justify-center text-[hsl(var(--primary))] xl:hidden" aria-label={mobileOpen ? 'Close menu' : 'Open menu'} aria-expanded={mobileOpen} aria-controls="mobile-nav" data-testid="button-mobile-menu">{mobileOpen ? <X size={24} /> : <Menu size={24} />}</button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-nav" className="f-menu-enter max-h-[calc(100dvh-76px)] overflow-y-auto border-t border-[hsl(var(--primary)/.35)] bg-[hsl(0_0%_5%)] xl:hidden">
          <nav className="container-wide grid py-4" aria-label="Mobile navigation">
            <button type="button" onClick={() => setMobileServices((v) => !v)} aria-expanded={mobileServices} aria-controls="mobile-services" className="f-focus flex min-h-[56px] items-center justify-between border-b border-[hsl(0_0%_16%)] text-left font-display text-xl font-bold" data-testid="button-mobile-services">
              Services <ChevronDown size={20} className={`text-[hsl(var(--primary))] transition-transform ${mobileServices ? 'rotate-180' : ''}`} />
            </button>
            <div id="mobile-services" hidden={!mobileServices} className="border-b border-[hsl(0_0%_16%)] pb-3" data-testid="menu-mobile-services">
              {divisions.map((d) => {
                const open = mobileDivision === d.key;
                return (
                  <div key={d.key} className="border-b border-[hsl(0_0%_13%)] last:border-0">
                    <button type="button" onClick={() => setMobileDivision(open ? null : d.key)} aria-expanded={open} aria-controls={`mobile-div-${d.key}`} className="f-focus flex min-h-[50px] w-full items-center justify-between pl-3 text-left text-[15px] font-semibold" data-testid={`button-mobile-service-${d.key}`}>
                      {d.label}<ChevronDown size={17} className={`text-[hsl(var(--primary))] transition-transform ${open ? 'rotate-180' : ''}`} />
                    </button>
                    <div id={`mobile-div-${d.key}`} hidden={!open} className="mb-3 ml-3 grid border-l-2 border-[hsl(var(--primary))] pl-4">
                      <Link href={d.href} className="f-focus py-2.5 text-[11px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))]">{d.label} overview</Link>
                      {d.services.map((s) => (
                        <Link key={s.label} href={s.href} className="f-focus py-2.5 text-[15px] text-[hsl(0_0%_78%)]" data-testid={`link-mobile-service-${s.slug}`}>{s.label}</Link>
                      ))}
                    </div>
                  </div>
                );
              })}
              <Link href="/services" className="f-focus mt-2 inline-flex min-h-[44px] items-center gap-2 pl-3 text-[12px] font-bold uppercase tracking-[.14em] text-[hsl(var(--primary))]" data-testid="link-mobile-all-services">View All Services <ArrowRight size={14} /></Link>
            </div>
            {navLinks.map((l) => (
              <Link key={l.href} href={l.href} className="f-focus flex min-h-[56px] items-center border-b border-[hsl(0_0%_16%)] font-display text-xl font-bold" data-testid={`link-mobile-${l.id}`}>{l.label}</Link>
            ))}
            <a href={phoneHref} onClick={() => trackFalconEvent('phone_click', { location: 'mobile_menu' })} className="f-focus mt-5 flex min-h-[52px] items-center justify-center gap-2 border border-[hsl(var(--primary))] text-sm font-bold tracking-wider text-[hsl(var(--primary))]"><Phone size={16} />{phone}</a>
            <EstimateLink location="mobile_menu" className="f-btn f-btn-gold mt-3 w-full" testId="button-mobile-quote">Get a Free Estimate</EstimateLink>
          </nav>
        </div>
      )}
    </header>
  );
}
