import { siteConfig } from '../js/data/site';

const SITE_URL = siteConfig.seo.siteUrl.replace(/\/$/, '');
const DEFAULT_IMAGE = `${SITE_URL}${siteConfig.seo.ogImage}`;

function upsertMeta(attrName, attrValue, content) {
  if (!content) return;
  let el = document.head.querySelector(`meta[${attrName}="${attrValue}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertLink(rel, href) {
  if (!href) return;
  let el = document.head.querySelector(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', rel);
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

/** Synchronizes document head metadata, canonical URL, Open Graph, Twitter cards, and JSON-LD per route. */
export function applyPageSeo({
  title,
  description,
  path = '/',
  keywords,
  robots = 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1',
  ogType = 'website',
  image = DEFAULT_IMAGE,
  imageAlt = `${siteConfig.name} — ${siteConfig.role}`,
  schema = null,
}) {
  const canonicalUrl = path === '/' ? `${SITE_URL}/` : `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;

  document.title = title;
  upsertLink('canonical', canonicalUrl);

  upsertMeta('name', 'description', description);
  upsertMeta('name', 'robots', robots);
  upsertMeta('name', 'googlebot', robots);
  if (keywords) upsertMeta('name', 'keywords', keywords);

  upsertMeta('property', 'og:type', ogType);
  upsertMeta('property', 'og:site_name', `${siteConfig.name} — Portfolio`);
  upsertMeta('property', 'og:locale', 'en_IN');
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', image);
  upsertMeta('property', 'og:image:secure_url', image);
  upsertMeta('property', 'og:image:type', 'image/jpeg');
  upsertMeta('property', 'og:image:width', '1200');
  upsertMeta('property', 'og:image:height', '630');
  upsertMeta('property', 'og:image:alt', imageAlt);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:url', canonicalUrl);
  upsertMeta('name', 'twitter:image', image);
  upsertMeta('name', 'twitter:image:alt', imageAlt);

  // Remove any legacy route JSON-LD scripts so each route emits a single clean graph
  ['json-ld-person', 'json-ld-collection', 'json-ld-ssr', 'json-ld-page'].forEach((id) => {
    if (id !== 'json-ld-page') {
      document.getElementById(id)?.remove();
    }
  });

  let script = document.getElementById('json-ld-page');
  if (schema) {
    if (!script) {
      script = document.createElement('script');
      script.id = 'json-ld-page';
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }
    script.text = JSON.stringify(schema);
  } else if (script) {
    script.remove();
  }
}
