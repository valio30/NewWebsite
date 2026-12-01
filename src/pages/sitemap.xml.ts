import type { APIRoute } from 'astro';
import { contactLink } from '../data/business';
import { services } from '../data/services';

export const GET: APIRoute = ({ site }) => {
  const paths = ['/', contactLink, ...services.map(({ slug }) => `/uslugi/${slug}/`)];
  const urls = paths.map((path) => `  <url><loc>${new URL(path, site).href}</loc></url>`);

  return new Response(
    ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">', ...urls, '</urlset>', ''].join('\n'),
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
