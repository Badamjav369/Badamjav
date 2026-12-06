import type { APIRoute } from 'astro';
import { getContent, locales, localePath, defaultLocale } from '../i18n';

/**
 * /sitemap.xml: every page in both languages, each with links to its other-language version.
 * New projects and hobby pages (those with `page`) in en.ts are picked up automatically.
 */
export const GET: APIRoute = ({ site }) => {
  const t = getContent(defaultLocale);
  const paths = [
    '/',
    ...t.projects.map((p) => `/work/${p.slug}/`),
    ...t.hobbies.flatMap((h) => (h.page ? [h.page] : [])),
  ];
  const abs = (p: string) => new URL(p, site).href;
  const alternates = (path: string) =>
    [
      ...locales.map((l) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${abs(localePath(l, path))}"/>`),
      `    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(localePath(defaultLocale, path))}"/>`,
    ].join('\n');

  const urls = paths.flatMap((path) =>
    locales.map((l) => `  <url>\n    <loc>${abs(localePath(l, path))}</loc>\n${alternates(path)}\n  </url>`),
  );

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
