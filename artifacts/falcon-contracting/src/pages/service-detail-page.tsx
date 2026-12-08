import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { ServiceDetail, type ServiceDetailData } from '@/components/service-detail';

export default function ServiceDetailPage({ data }: { data: ServiceDetailData }) {
  return (
    <div className="min-h-[100dvh] bg-[hsl(var(--charcoal))]">
      <SiteHeader />
      <main id="main-content">
        <ServiceDetail data={data} />
      </main>
      <SiteFooter />
    </div>
  );
}
