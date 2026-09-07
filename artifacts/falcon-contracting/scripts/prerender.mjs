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

  for (const route of publicRoutes) {
    const seo = seoForPath(route);
    const pageUrl = seo.canonical || `${siteOrigin}${route}`;
    const markup = render(route, legacyArticleBodies[route.slice(1)]);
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
  const existingRoutes = new Set(Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), ([, route]) => route));
  const missingRoutes = publicRoutes.filter((route) => !existingRoutes.has(route));
  const additions = missingRoutes.map((route) => {
    const isService = route.startsWith('/services/');
    const isArticle = route !== '/' && !isService && !['/about', '/gallery', '/contact', '/blog'].includes(route);
    const lastmod = new Date().toISOString().slice(0, 10);
    return `  <url><loc>${route}</loc><lastmod>${lastmod}</lastmod><changefreq>${isArticle ? 'yearly' : isService ? 'monthly' : 'monthly'}</changefreq><priority>${route === '/' ? '1.0' : isService ? '0.8' : '0.6'}</priority></url>`;
  }).join('\n');
  const augmentedSitemap = additions ? sitemap.replace('</urlset>', `${additions}\n</urlset>`) : sitemap;
  await writeFile(sitemapPath, augmentedSitemap.replaceAll('<loc>/', `<loc>${siteOrigin}/`));
} finally {
  await vite.close();
}