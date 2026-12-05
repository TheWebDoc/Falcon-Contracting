import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { DivisionOverview } from '@/components/division-overview';
import { homeRenovationsOverview } from '@/data/homeRenovations';

export default function HomeRenovationsPage() {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <DivisionOverview data={homeRenovationsOverview} />
      </main>
      <SiteFooter />
    </div>
  );
}
