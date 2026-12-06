import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '../config/site';
import { workCases } from '../data/work';

type SitemapUrl = {
  loc: string;
  lastmod?: string;
};

const base = site.siteUrl.replace(/\/$/, '');

const staticPaths = [
  '/',
  '/services/',
  '/services/programmatic-seo/',
  '/services/geo/',
  '/services/website-development/',
  '/work/',
  '/insights/',
  '/global/',
  '/global/tools/',
  '/global/tools/us-address-generator/',
  '/global/tutorials/',
  '/about/',
  '/contact/',
  '/privacy/',
];

const escapeXml = (value: string) =>
  value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');

export const GET: APIRoute = async () => {
  const posts = (await getCollection('insights')).filter(
    (post) => !post.data.draft
  );
  const globalPosts = (await getCollection('goingGlobal')).filter(
    (post) => !post.data.draft
  );

  const urls: SitemapUrl[] = [
    ...staticPaths.map((path) => ({ loc: `${base}${path}` })),
    ...posts.map((post) => ({
      loc: `${base}/insights/${post.id}/`,
      lastmod: (post.data.updatedAt ?? post.data.publishedAt)
        .toISOString()
        .slice(0, 10),
    })),
    ...globalPosts.map((post) => ({
      loc: `${base}/global/tutorials/${post.id}/`,
      lastmod: (post.data.updatedAt ?? post.data.publishedAt)
        .toISOString()
        .slice(0, 10),
    })),
    ...workCases.map((item) => ({ loc: `${base}/work/${item.slug}/` })),
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    ({ loc, lastmod }) => `  <url>
    <loc>${escapeXml(loc)}</loc>${
      lastmod ? `\n    <lastmod>${lastmod}</lastmod>` : ''
    }
  </url>`
  )
  .join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
