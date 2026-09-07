import { renderToStaticMarkup } from 'react-dom/server';
import App, { guideContent, pageMeta, posts, serviceSeo, services } from './App';

const siteOrigin = 'https://falconcontractinginc.com';

export const publicRoutes = Array.from(new Set([
  '/',
  '/about',
  '/gallery',
  '/contact',
  '/blog',
  ...Object.keys(pageMeta).filter((path) => path.startsWith('/services/')),
  ...Object.keys(serviceSeo).map((slug) => `/services/${slug}`),
  ...services.map((service) => `/services/${service.slug}`),
  ...Object.keys(guideContent).map((slug) => `/${slug}`),
  ...posts.map((post) => `/${post.slug}`),
]));

export function render(url: string, staticArticleBody?: string) {
  return renderToStaticMarkup(<App staticLocation={url} staticArticleBody={staticArticleBody} />);
}

export function seoForPath(url: string) {
  const pathname = url.split('?')[0].replace(/\/+$/, '') || '/';
  const guide = guideContent[pathname.slice(1)];
  const article = posts.find((post) => `/${post.slug}` === pathname);
  const serviceSlug = pathname.startsWith('/services/') ? pathname.slice('/services/'.length) : '';
  const service = services.find((item) => item.slug === serviceSlug);
  const serviceMeta = serviceSeo[serviceSlug];
  return guide
    ? { title: guide.title, description: guide.description, canonical: guide.canonical }
    : article
      ? { title: `${article.title} | Falcon Field Notes`, description: article.seoDescription, canonical: `${siteOrigin}/${article.slug}` }
      : pageMeta[pathname] ?? (service
        ? {
            title: serviceMeta?.title ?? `${service.title} Calgary | Falcon Contracting`,
            description: service.short,
            canonical: serviceMeta?.canonical ?? `${siteOrigin}${pathname}`,
          }
        : pageMeta['/']);
}