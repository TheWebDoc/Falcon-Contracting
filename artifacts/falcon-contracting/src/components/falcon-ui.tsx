import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from 'react';
import { useLocation } from 'wouter';
import { Minus, Plus } from 'lucide-react';
import { ESTIMATE_HASH, scrollToId, trackFalconEvent } from '@/lib/falcon';

/** Link to the central estimate form on the homepage (/#estimate), with optional preselection query. */
export function EstimateLink({ href = `/${ESTIMATE_HASH}`, className = '', children, location: trackLocation, testId }: { href?: string; className?: string; children: ReactNode; location: string; testId?: string }) {
  const [path, navigate] = useLocation();
  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    trackFalconEvent('estimate_cta_click', { location: trackLocation });
    const hasQuery = href.includes('?');
    if (path === '/' && !hasQuery) {
      window.history.replaceState(window.history.state, '', `${window.location.pathname}${window.location.search}${ESTIMATE_HASH}`);
      scrollToId('estimate');
      return;
    }
    navigate(href);
  };
  return <a href={href} onClick={onClick} className={className} data-testid={testId}>{children}</a>;
}

/** Scroll to the location hash after the page mounts (runs after the router's scroll-to-top). */
export function useHashScroll() {
  useEffect(() => {
    const hash = window.location.hash.replace('#', '');
    if (!hash) return;
    const t = window.setTimeout(() => scrollToId(hash, hash === 'estimate'), 80);
    return () => window.clearTimeout(t);
  }, []);
}

/** Restrained one-time reveal; content stays visible without JS (prerender) and with reduced motion. */
export function Reveal({ children, className = '', as: Tag = 'div', delay = 0 }: { children: ReactNode; className?: string; as?: 'div' | 'li' | 'article'; delay?: number }) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    document.documentElement.setAttribute('data-reveal-ready', '');
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) { setShown(true); return; }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { setShown(true); io.unobserve(entry.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <Tag ref={ref as never} className={`f-reveal ${shown ? 'is-in' : ''} ${className}`} style={delay ? { transitionDelay: `${delay}ms` } : undefined}>{children}</Tag>;
}

export function Kicker({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <p className={`f-kicker ${className}`}>{children}</p>;
}

export type FaqItem = { question: string; answer: string };

/** Accessible accordion. Answers are always present in the HTML (hidden attribute), gold plus/minus icons. */
export function FaqAccordion({ items, defaultOpen = [], idPrefix, tone = 'grey' }: { items: FaqItem[]; defaultOpen?: number[]; idPrefix: string; tone?: 'grey' | 'white' }) {
  const [open, setOpen] = useState<number[]>(defaultOpen);
  const toggle = (i: number) => setOpen((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));
  const containerBg = tone === 'grey' ? 'bg-[hsl(var(--paper))]' : 'bg-[hsl(var(--paper-grey))]';
  return (
    <div className="grid gap-3">
      {items.map((item, i) => {
        const isOpen = open.includes(i);
        const btnId = `${idPrefix}-q-${i}`;
        const panelId = `${idPrefix}-a-${i}`;
        return (
          <div key={item.question} className={`${containerBg} border transition-colors ${isOpen ? 'border-[hsl(var(--primary))]' : 'border-[hsl(var(--paper-line))]'}`}>
            <h3>
              <button id={btnId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => toggle(i)} className="f-focus flex w-full items-center justify-between gap-6 px-5 py-5 text-left md:px-7" data-testid={`button-faq-${idPrefix}-${i}`}>
                <span className="font-display text-base font-bold leading-snug md:text-lg">{item.question}</span>
                <span className="flex h-8 w-8 shrink-0 items-center justify-center border border-[hsl(var(--primary))] text-[hsl(40_72%_38%)]" aria-hidden="true">{isOpen ? <Minus size={16} /> : <Plus size={16} />}</span>
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className="px-5 pb-6 md:px-7">
              <p className="max-w-3xl text-[15px] leading-7 f-muted-light">{item.answer}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
