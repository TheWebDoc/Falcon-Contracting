import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { DivisionOverview } from '@/components/division-overview';
import { basementDevelopmentOverview } from '@/data/basementDevelopment';

export default function BasementDevelopmentPage() {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <DivisionOverview data={basementDevelopmentOverview} />
      </main>
      <SiteFooter />
    </div>
  );
}
