import { renderToStaticMarkup } from 'react-dom/server';
import App, { businessName, guideContent, pageMeta, posts, serviceSeo, services, templateCServices } from './App';
import { articleSeoTitles } from './data/articleSeoTitles';
import { ourProjectsGalleryOgImage } from './data/ourProjectsGallery';

const siteOrigin = 'https://falconcontractinginc.com';

const legacyRouteAliases: Record<string, string> = {
  '/renovation': '/services/home-renovations',
  '/landscaping-service': '/services/landscaping',
  '/detached-garage-calgary': '/services/garages',
  '/contact-us': '/contact',
  '/projects': '/gallery',
  '/portfolio/kitchen-renovation': '/services/kitchen-renovations',
  '/portfolio/house-addition': '/services/home-additions',
  '/portfolio/basement-development': '/services/basement-development',
  '/portfolio/load-bearing-wall-removal': '/services/load-bearing-wall-removal',
  '/portfolio/bathroom-renovation': '/services/bathroom-renovations',
  '/portfolio/paving-stone': '/services/paving-stones',
  '/portfolio/fence': '/services/fence-installations',
  '/portfolio/deck': '/services/deck-building',
  '/portfolio/pergola': '/services/landscaping',
  '/portfolio/concrete': '/services/landscaping',
  '/portfolio/retaining-wall': '/services/retaining-walls',
  '/portfolio/accessory-residential-building': '/services/accessory-residential-buildings',
  '/portfolio/detached-garage-portfolio': '/services/detached-garage-builds',
};

export const publicRoutes = Array.from(new Set([
  '/',
  '/about',
  '/services',
  '/sitemap',
  '/thank-you',
  '/gallery',
  '/contact',
  '/blog',
  '/service-areas',
  ...Object.keys(pageMeta).filter((path) => path.startsWith('/services/') && services.some((service) => `/services/${service.slug}` === path)),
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
  const canonicalPath = legacyRouteAliases[pathname] ?? pathname;
  const guide = guideContent[canonicalPath.slice(1)];
  const article = posts.find((post) => `/${post.slug}` === canonicalPath);
  const serviceSlug = canonicalPath.startsWith('/services/') ? canonicalPath.slice('/services/'.length) : '';
  const service = services.find((item) => item.slug === serviceSlug);
  const serviceMeta = serviceSeo[serviceSlug];
  const templateC = templateCServices[serviceSlug];
  const result = canonicalPath === '/thank-you'
    ? { title: 'Thank You | Falcon Contracting Inc.', description: 'Contact Falcon Contracting about your home improvement project.', canonical: `${siteOrigin}/thank-you` }
    : guide
    ? { title: guide.title, description: guide.description, canonical: guide.canonical }
    : article
      ? { title: `${article.title} | Falcon Field Notes`, description: article.seoDescription, canonical: `${siteOrigin}/${article.slug}` }
      : templateC
        ? {
            title: templateC.seo.title,
            description: templateC.seo.description,
            canonical: templateC.seo.canonical,
            ogImage: templateC.hero.photo.src,
            ogImageAlt: templateC.hero.photo.alt,
          }
        : canonicalPath === '/gallery'
          ? {
              ...pageMeta['/gallery'],
              ogImage: ourProjectsGalleryOgImage.src,
              ogImageAlt: ourProjectsGalleryOgImage.alt,
            }
          : pageMeta[canonicalPath] ?? (service
          ? {
              title: serviceMeta?.title ?? `${service.title} Calgary | Falcon Contracting`,
              description: serviceMeta?.description ?? service.short,
              canonical: serviceMeta?.canonical ?? `${siteOrigin}${canonicalPath}`,
            }
          : pageMeta['/']);
  return { ...result, title: (article && articleSeoTitles[article.slug]) || businessName(result.title), description: businessName(result.description) };
}