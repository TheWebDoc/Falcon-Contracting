import { createServer } from 'vite';
import { mkdir, readdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const projectRoot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outputRoot = path.join(projectRoot, 'dist', 'public');
const siteOrigin = (process.env.VITE_SITE_URL || 'https://falconcontractinginc.com').replace(/\/+$/, '');
const routes = [
  '/',
  '/services/home-renovations',
  '/services/basement-development',
  '/services/secondary-suites',
  '/services/kitchens-bathrooms',
  '/services/garages',
  '/services/landscaping',
  '/services/framing',
  '/services/roofing',
  '/about',
  '/gallery',
  '/contact',
  '/blog',
  '/open-concept-kitchen-load-bearing-wall-calgary',
  '/cost-of-load-bearing-wall-removal-in-calgary',
  '/how-to-tell-if-a-wall-is-load-bearing',
  '/load-bearing-wall-removal-calgary-guide',
  '/best-basement-renovation-contractors-in-calgary',
  '/basement-bar-renovation-calgary',
  '/luxury-basement-renovation-calgary',
  '/small-bathroom-renovation-in-calgary',
  '/small-basement-renovation-in-calgary',
  '/basement-renovation-design-ideas-calgary',
  '/basement-development-cost-in-calgary',
];

const template = await readFile(path.join(outputRoot, 'index.html'), 'utf8');
const builtAssets = await readdir(path.join(outputRoot, 'assets'));
const vite = await createServer({
  root: projectRoot,
  configFile: path.join(projectRoot, 'vite.config.ts'),
  server: { middlewareMode: true },
  appType: 'custom',
});

try {
  const { render, seoForPath } = await vite.ssrLoadModule('/src/ssr.tsx');

  for (const route of routes) {
    const seo = seoForPath(route);
    const pageUrl = seo.canonical || `${siteOrigin}${route}`;
    const markup = render(route);
    const page = template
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

    if (route === '/') {
      await writeFile(path.join(outputRoot, 'index.html'), page);
    } else {
      const routeDirectory = path.join(outputRoot, route.slice(1));
      await mkdir(routeDirectory, { recursive: true });
      await writeFile(path.join(routeDirectory, 'index.html'), page);
    }
  }

  const sitemapPath = path.join(outputRoot, 'sitemap.xml');
  const sitemap = await readFile(sitemapPath, 'utf8');
  await writeFile(sitemapPath, sitemap.replaceAll('<loc>/', `<loc>${siteOrigin}/`));
} finally {
  await vite.close();
}