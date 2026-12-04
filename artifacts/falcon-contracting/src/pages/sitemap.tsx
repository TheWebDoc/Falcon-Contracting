import { Link } from 'wouter';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { Kicker } from '@/components/falcon-ui';

export type SitemapGroup = { title: string; links: { href: string; label: string }[] };

export default function SitemapPage({ groups }: { groups: SitemapGroup[] }) {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <section className="f-dark f-blueprint py-16 md:py-20">
          <div className="container-wide">
            <Kicker>Falcon Contracting Inc.</Kicker>
            <h1 className="mt-4 font-display text-4xl font-extrabold tracking-tight md:text-5xl">HTML Sitemap</h1>
            <p className="mt-5 max-w-2xl text-[17px] leading-8 f-muted-dark">Every public page on the Falcon Contracting website, grouped by section.</p>
          </div>
        </section>
        <section className="f-light py-16 md:py-20">
          <div className="container-wide grid gap-12 md:grid-cols-2 lg:grid-cols-3">
            {groups.map((g) => (
              <div key={g.title}>
                <h2 className="border-b-2 border-[hsl(var(--primary))] pb-3 font-display text-xl font-extrabold">{g.title}</h2>
                <ul className="mt-4 grid gap-2">
                  {g.links.map((l) => <li key={l.href}><Link href={l.href} className="f-focus f-link-gold text-[15px] hover:text-[hsl(40_72%_34%)]">{l.label}</Link></li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
