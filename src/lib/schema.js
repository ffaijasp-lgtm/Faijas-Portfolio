import { siteConfig } from '../js/data/site.js';
import { dailiesVideos, projects } from '../js/data/project.js';

const SITE_URL = siteConfig.seo.siteUrl.replace(/\/$/, '');
const OG_IMAGE_URL = `${SITE_URL}${siteConfig.seo.ogImage}`;

export function getPersonEntity() {
  return {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: siteConfig.name,
    alternateName: 'Faijas',
    jobTitle: siteConfig.role,
    description: siteConfig.summary,
    url: `${SITE_URL}/`,
    image: {
      '@type': 'ImageObject',
      url: OG_IMAGE_URL,
      width: 1200,
      height: 630,
    },
    email: `mailto:${siteConfig.email}`,
    telephone: `+91${siteConfig.phone}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Wayanad',
      addressRegion: 'Kerala',
      addressCountry: 'IN',
    },
    sameAs: [siteConfig.links.linkedin].filter(Boolean),
    worksFor: {
      '@type': 'Organization',
      name: 'Xen AI Media (Xeventure IT Solutions)',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Wayanad',
        addressRegion: 'Kerala',
        addressCountry: 'IN',
      },
    },
    alumniOf: [
      {
        '@type': 'EducationalOrganization',
        name: 'Xen Education',
      },
    ],
    knowsLanguage: siteConfig.languages.map((l) => l.language),
    knowsAbout: [
      'Digital Marketing',
      'AI Image Creation',
      'AI Video Creation',
      'Social Media Marketing',
      'Search Engine Optimization (SEO)',
      'On-Page SEO',
      'Meta Ads',
      'Google Ads',
      'WordPress',
      'Adobe Photoshop',
      'Canva',
      'CapCut',
      'Prompt Direction',
    ],
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Digital Marketing & AI Content Services',
      itemListElement: siteConfig.skills.map((skill) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: skill.category,
          description: skill.description,
        },
      })),
    },
  };
}

export function getWebsiteEntity() {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    url: `${SITE_URL}/`,
    name: siteConfig.seo.defaultTitle,
    description: siteConfig.seo.defaultDescription,
    inLanguage: 'en',
    publisher: { '@id': `${SITE_URL}/#person` },
  };
}

function toVideoObject(item, index) {
  const year = item.year || '2026';
  const base = {
    '@type': 'VideoObject',
    name: item.title,
    description: item.description,
    uploadDate: `${year}-01-01T00:00:00+05:30`,
    creator: { '@id': `${SITE_URL}/#person` },
    genre: item.category,
  };

  if (item.youtubeId) {
    base.thumbnailUrl = `https://i.ytimg.com/vi/${item.youtubeId}/hqdefault.jpg`;
    base.embedUrl = `https://www.youtube.com/embed/${item.youtubeId}`;
    base.contentUrl = `https://www.youtube.com/watch?v=${item.youtubeId}`;
  } else {
    base.thumbnailUrl = OG_IMAGE_URL;
  }

  return {
    '@type': 'ListItem',
    position: index + 1,
    item: base,
  };
}

export function buildHomeSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      getPersonEntity(),
      getWebsiteEntity(),
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: siteConfig.seo.defaultTitle,
        description: siteConfig.seo.defaultDescription,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        mainEntity: { '@id': `${SITE_URL}/#person` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#featured-works`,
        name: 'Selected AI Video & Marketing Works',
        numberOfItems: dailiesVideos.length,
        itemListElement: dailiesVideos.map(toVideoObject),
      },
    ],
  };
}

export function buildProjectsSchema() {
  const title = `Projects & Campaigns — ${siteConfig.name}`;
  const description = `Browse ${projects.length} AI video commercials, brand films, fashion reels, food & retail campaigns, and AI influencer productions by ${siteConfig.name}.`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      getPersonEntity(),
      getWebsiteEntity(),
      {
        '@type': 'CollectionPage',
        '@id': `${SITE_URL}/projects#webpage`,
        url: `${SITE_URL}/projects`,
        name: title,
        description,
        inLanguage: 'en',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#person` },
        mainEntity: { '@id': `${SITE_URL}/projects#itemlist` },
        primaryImageOfPage: {
          '@type': 'ImageObject',
          url: OG_IMAGE_URL,
          width: 1200,
          height: 630,
        },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${SITE_URL}/projects#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Home',
            item: `${SITE_URL}/`,
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: 'Projects & Campaigns',
            item: `${SITE_URL}/projects`,
          },
        ],
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/projects#itemlist`,
        name: `All Projects & Campaigns by ${siteConfig.name}`,
        numberOfItems: projects.length,
        itemListElement: projects.map(toVideoObject),
      },
    ],
  };
}
