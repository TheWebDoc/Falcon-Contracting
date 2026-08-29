import { useEffect } from 'react';
import { Link } from 'wouter';

export default function NotFound() {
  useEffect(() => {
    document.title = 'Page Not Found | Falcon Contracting Inc.';
    let robots = document.head.querySelector('meta[name="robots"]') as HTMLMetaElement | null;
    if (!robots) {
      robots = document.createElement('meta');
      robots.name = 'robots';
      document.head.appendChild(robots);
    }
    robots.content = 'noindex, follow';
    document.getElementById('falcon-jsonld')?.remove();
  }, []);
  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-[hsl(var(--secondary))] px-5 text-[hsl(var(--secondary-foreground))]">
      <section className="w-full max-w-xl border-l-2 border-[hsl(var(--primary))] pl-7">
        <p className="font-mono-brand text-xs uppercase tracking-[.16em] text-[hsl(var(--primary))]">404 / Page not found</p>
        <h1 className="mt-6 font-display text-5xl font-semibold leading-none tracking-[-.05em]">This page is not part of the plan.</h1>
        <p className="mt-6 max-w-md text-base leading-7 text-[hsl(var(--secondary-foreground)/.68)]">The address may have changed or the link may be incomplete. Return to Falcon Contracting’s homepage to keep exploring.</p>
        <Link href="/" className="mt-8 inline-flex bg-[hsl(var(--primary))] px-5 py-3 text-xs font-bold uppercase tracking-[.13em] text-[hsl(var(--primary-foreground))]">Return home</Link>
      </section>
    </main>
  );
}
