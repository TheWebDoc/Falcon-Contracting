import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { DivisionOverview } from '@/components/division-overview';
import { landscapingOverview } from '@/data/landscapingOutdoorLiving';

export default function LandscapingOutdoorLivingPage() {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <DivisionOverview data={landscapingOverview} />
      </main>
      <SiteFooter />
    </div>
  );
}
