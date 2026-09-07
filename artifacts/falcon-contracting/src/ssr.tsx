import { renderToStaticMarkup } from 'react-dom/server';
import App, { guideContent, pageMeta } from './App';

export function render(url: string) {
  return renderToStaticMarkup(<App staticLocation={url} />);
}

export function seoForPath(url: string) {
  const pathname = url.split('?')[0].replace(/\/+$/, '') || '/';
  const guide = guideContent[pathname.slice(1)];
  return guide
    ? { title: guide.title, description: guide.description, canonical: guide.canonical }
    : pageMeta[pathname] ?? pageMeta['/'];
}