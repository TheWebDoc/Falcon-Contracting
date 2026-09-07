import { renderToStaticMarkup } from 'react-dom/server';
import App, { guideContent, pageMeta } from './App';
import { featuredArticle } from './data/featuredArticle';

export function render(url: string) {
  return renderToStaticMarkup(<App staticLocation={url} />);
}

export function seoForPath(url: string) {
  const pathname = url.split('?')[0].replace(/\/+$/, '') || '/';
  const guide = guideContent[pathname.slice(1)];
  return guide
    ? { title: guide.title, description: guide.description, canonical: guide.canonical }
    : pathname === `/${featuredArticle.slug}`
      ? { title: `${featuredArticle.title} | Falcon Field Notes`, description: featuredArticle.seoDescription, canonical: `https://falconcontractinginc.com/${featuredArticle.slug}` }
    : pageMeta[pathname] ?? pageMeta['/'];
}