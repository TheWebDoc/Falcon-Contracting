import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { CheckCircle2, Phone } from 'lucide-react';
import { hasEstimateReceipt } from '@/lib/estimate';

export function ThankYou() {
  const [accepted, setAccepted] = useState(false);
  useEffect(() => {
    setAccepted(hasEstimateReceipt());
    document.title = 'Thank You | Falcon Contracting Inc.';
    const robots = document.querySelector('meta[name="robots"]');
    const previous = robots?.getAttribute('content');
    robots?.setAttribute('content', 'noindex, follow');
    return () => { if (previous) robots?.setAttribute('content', previous); };
  }, []);
  return (
    <main className="flex min-h-[80vh] items-center justify-center px-6 py-24 text-center">
      <div className="max-w-2xl">
        <CheckCircle2 className="mx-auto mb-8 h-14 w-14 text-[hsl(var(--primary))]" />
        <h1 className="font-display text-4xl md:text-6xl">{accepted ? 'Thank You for Your Inquiry!' : 'Let’s Discuss Your Project'}</h1>
        <p className="mt-8 text-lg leading-8 text-[hsl(var(--muted-foreground))]">{accepted ? 'Your estimate request has been successfully submitted. A member of the Falcon Contracting team will be in touch within one business day to discuss your project.' : 'Submit an estimate request to tell us about your plans. If you already submitted an inquiry and need help confirming receipt, please contact our team.'}</p>
        <p className="mt-6">For immediate inquiries, call <a href="tel:+15874357321" className="inline-flex items-center gap-2 text-[hsl(var(--primary))] underline"><Phone size={16} />587-435-7321</a>.</p>
        <Link href={accepted ? '/' : '/#estimate'} className="mt-10 inline-flex bg-[hsl(var(--primary))] px-8 py-4 text-sm font-bold text-[hsl(var(--primary-foreground))]">{accepted ? 'Back to Home' : 'Get a Free Estimate'}</Link>
      </div>
    </main>
  );
}
