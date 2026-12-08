import { createServer } from 'vite';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(projectRoot, 'dist', 'public');
const siteOrigin = (process.env.VITE_SITE_URL || 'https://falconcontractinginc.com').replace(/\/+$/, '');
const template = await readFile(path.join(outputRoot, 'index.html'), 'utf8');
const builtAssets = await readdir(path.join(outputRoot, 'assets'));
const vite = await createServer({
  root: projectRoot,
  configFile: path.join(projectRoot, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render, seoForPath, publicRoutes } = await vite.ssrLoadModule('/src/ssr.tsx');
  const { legacyArticleBodies } = await vite.ssrLoadModule('/src/data/legacyArticleBodies.ts');
  const { homeFaqs, servicesFaqs } = await vite.ssrLoadModule('/src/data/pageFaqs.ts');
  const { homeRenovationFaqs } = await vite.ssrLoadModule('/src/data/homeRenovations.ts');
  const { basementDevelopmentFaqs } = await vite.ssrLoadModule('/src/data/basementDevelopment.ts');
  const { detachedGarageFaqs } = await vite.ssrLoadModule('/src/data/detachedGarages.ts');
  const { landscapingFaqs } = await vite.ssrLoadModule('/src/data/landscapingOutdoorLiving.ts');
  const divisionOverviews = {
    '/services/home-renovations': { name: 'Home Renovations', faqs: homeRenovationFaqs },
    '/services/basement-development': { name: 'Basement Development', faqs: basementDevelopmentFaqs },
    '/services/garages': { name: 'Detached Garages', faqs: detachedGarageFaqs },
    '/services/landscaping': { name: 'Landscaping & Outdoor Living', faqs: landscapingFaqs },
  };

  for (const route of publicRoutes) {
    const seo = seoForPath(route);
    const pageUrl = seo.canonical || `${siteOrigin}${route}`;
    const markup = render(route, legacyArticleBodies[route.slice(1)]);
    let page = template
      .replace(/<title>[^<]*<\/title>/, `<title>${seo.title}</title>`)
      .replace(/<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${seo.description}" />`)
      .replace(/<link rel="canonical" href="[^"]*" \/>/, `<link rel="canonical" href="${pageUrl}" />`)
      .replace(/<meta property="og:title" content="[^"]*" \/>/, `<meta property="og:title" content="${seo.title}" />`)
      .replace(/<meta property="og:description" content="[^"]*" \/>/, `<meta property="og:description" content="${seo.description}" />`)
      .replace(/<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${pageUrl}" />`)
      .replace(/<meta name="twitter:title" content="[^"]*" \/>/, `<meta name="twitter:title" content="${seo.title}" />`)
      .replace(/<meta name="twitter:description" content="[^"]*" \/>/, `<meta name="twitter:description" content="${seo.description}" />`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`)
      .replaceAll(/\/@fs\/.*?\/attached_assets\/([^"/?]+)/g, (_match, sourceFile) => {
        const sourceStem = sourceFile.replace(/\.[^.]+$/, '');
        const builtFile = builtAssets.find((asset) => asset.startsWith(`${sourceStem}-`) || asset === sourceFile);
        return builtFile ? `/assets/${builtFile}` : sourceFile;
      });

    if (route === '/thank-you') {
      page = page.replace(/<meta name="robots" content="[^"]*" \/>/, '<meta name="robots" content="noindex, follow" />');
    }
    const division = divisionOverviews[route];
    const faqs = route === '/' ? homeFaqs : route === '/services' ? servicesFaqs : division ? division.faqs : [];
    if (faqs.length) {
      page = page.replace(/(<script id="falcon-jsonld" type="application\/ld\+json">)([\s\S]*?)(<\/script>)/, (_match, opening, json, closing) => {
        const business = JSON.parse(json);
        delete business['@context'];
        const structuredData = {
          '@context': 'https://schema.org',
          '@graph': [
            business,
            ...(division ? [
              { '@type': 'BreadcrumbList', itemListElement: [
                { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteOrigin}/` },
                { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteOrigin}/services` },
                { '@type': 'ListItem', position: 3, name: division.name, item: pageUrl },
              ] },
              { '@type': 'Service', name: division.name, description: seo.description, url: pageUrl, areaServed: 'Calgary', provider: { '@type': 'GeneralContractor', name: 'Falcon Contracting Inc.', url: `${siteOrigin}/` } },
            ] : []),
            { '@type': 'FAQPage', '@id': `${pageUrl}#faq`, mainEntity: faqs.map(({ question, answer }) => ({ '@type': 'Question', name: question, acceptedAnswer: { '@type': 'Answer', text: answer } })) },
          ],
        };
        return `${opening}${JSON.stringify(structuredData).replace(/</g, '\\u003c')}${closing}`;
      });
    }
    if (route === '/') {
      await writeFile(path.join(outputRoot, 'index.html'), page);
    } else {
      const routeDirectory = path.join(outputRoot, route.slice(1));
      await mkdir(routeDirectory, { recursive: true });
      await writeFile(path.join(routeDirectory, 'index.html'), page);
    }
  }

  const sitemapPath = path.join(outputRoot, 'sitemap.xml');
  const additions = publicRoutes.filter((route) => route !== '/thank-you').map((route) => {
    const isService = route.startsWith('/services/');
    const isArticle = route !== '/' && !isService && !['/about', '/services', '/sitemap', '/gallery', '/contact', '/blog', '/service-areas'].includes(route);
    const lastmod = new Date().toISOString().slice(0, 10);
    return `  <url><loc>${siteOrigin}${route}</loc><lastmod>${lastmod}</lastmod><changefreq>${isArticle ? 'yearly' : 'monthly'}</changefreq><priority>${route === '/' ? '1.0' : isService ? '0.8' : '0.6'}</priority></url>`;
  }).join('\n');
  await writeFile(sitemapPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${additions}\n</urlset>\n`);
} finally {
  await vite.close();
}