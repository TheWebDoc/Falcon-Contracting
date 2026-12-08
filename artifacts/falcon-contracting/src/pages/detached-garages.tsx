import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { DivisionOverview } from '@/components/division-overview';
import { detachedGaragesOverview } from '@/data/detachedGarages';

export default function DetachedGaragesPage() {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <DivisionOverview data={detachedGaragesOverview} />
      </main>
      <SiteFooter />
    </div>
  );
}
