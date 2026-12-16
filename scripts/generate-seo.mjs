import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { siteConfig } from '../src/js/data/site.js';
import { projects, projectCategories, dailiesVideos } from '../src/js/data/project.js';
import { buildHomeSchema, buildProjectsSchema } from '../src/lib/schema.js';

const ROOT_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PUBLIC_DIR = path.join(ROOT_DIR, 'public');
const DIST_DIR = path.join(ROOT_DIR, 'dist');
const SITE_URL = siteConfig.seo.siteUrl.replace(/\/$/, '');
const OG_IMAGE_URL = `${SITE_URL}${siteConfig.seo.ogImage}`;
const TODAY = new Date().toISOString().slice(0, 10);

function escapeHtml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function escapeXml(str = '') {
  return String(str)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

function safeJsonLd(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function buildRobotsTxt() {
  const aiAndSearchAgents = [
    'Googlebot',
    'Googlebot-Image',
    'Googlebot-Video',
    'Google-Extended',
    'Bingbot',
    'OAI-SearchBot',
    'GPTBot',
    'ChatGPT-User',
    'ClaudeBot',
    'Claude-Web',
    'anthropic-ai',
    'PerplexityBot',
    'Applebot',
    'Applebot-Extended',
    'meta-externalagent',
    'Amazonbot',
    'DuckAssistBot',
    'cohere-ai',
  ];

  const blocks = aiAndSearchAgents.map((ua) => `User-agent: ${ua}\nAllow: /`).join('\n\n');

  return `# Search engines & generative AI crawlers welcome
# LLMs context: ${SITE_URL}/llms.txt
# Full dossier: ${SITE_URL}/llms-full.txt

User-agent: *
Allow: /

${blocks}

Sitemap: ${SITE_URL}/sitemap.xml
`;
}

function buildSitemapXml() {
  const uniqueDailyImages = [...new Set(dailiesVideos.map((v) => v.youtubeId).filter(Boolean))].map(
    (id) => ({
      loc: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      title: dailiesVideos.find((v) => v.youtubeId === id)?.title || siteConfig.name,
    })
  );

  const uniqueProjectImages = [...new Set(projects.map((p) => p.youtubeId).filter(Boolean))].map(
    (id) => ({
      loc: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      title: projects.find((p) => p.youtubeId === id)?.title || siteConfig.name,
    })
  );

  const homeImagesXml = [
    `    <image:image>\n      <image:loc>${escapeXml(OG_IMAGE_URL)}</image:loc>\n      <image:title>${escapeXml(siteConfig.seo.defaultTitle)}</image:title>\n    </image:image>`,
    ...uniqueDailyImages.map(
      (img) =>
        `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
    ),
  ].join('\n');

  const projectImagesXml = uniqueProjectImages
    .map(
      (img) =>
        `    <image:image>\n      <image:loc>${escapeXml(img.loc)}</image:loc>\n      <image:title>${escapeXml(img.title)}</image:title>\n    </image:image>`
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>${SITE_URL}/</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>1.0</priority>
${homeImagesXml}
  </url>
  <url>
    <loc>${SITE_URL}/projects</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.9</priority>
${projectImagesXml}
  </url>
</urlset>
`;
}

function buildLlmsTxt() {
  const categoryList = projectCategories.filter((c) => c !== 'All').join(', ');

  return `# ${siteConfig.name}

> ${siteConfig.role} based in ${siteConfig.location}, India. ${siteConfig.summary}

## Core Focus
- **AI Video & Content Creation:** Commercial AI films, vertical social reels, and AI influencer/spokesperson productions using generative workflows, CapCut, Adobe Photoshop, and Canva.
- **Digital Marketing & Paid Media:** Social media audience growth (Instagram & Facebook), Meta Ads, Google Ads, persuasive ad copywriting, and conversion creatives.
- **Search Engine Optimization (SEO):** On-page SEO, structured heading architecture, WordPress content structuring, and Schema.org metadata.

## Primary Pages & AI Resources
- [Home & Portfolio Overview](${SITE_URL}/): Showreel, 35mm filmstrip highlights, featured dailies, interactive AI gallery, social growth showcase, skills pipeline, experience, and contact.
- [Projects & Campaigns Archive (${projects.length} Clips)](${SITE_URL}/projects): Filterable portfolio across ${categoryList}.
- [Full Portfolio Dossier (llms-full.txt)](${SITE_URL}/llms-full.txt): Complete structured record of skills, career history, education, and all ${projects.length} projects with YouTube links.
- [Resume PDF](${SITE_URL}/Resume.pdf): Printable curriculum vitae for ${siteConfig.name}.
- [XML Sitemap](${SITE_URL}/sitemap.xml): Canonical indexable URLs and image metadata.

## Featured Work (Selected Dailies)
${dailiesVideos
  .map(
    (v) =>
      `- **${v.title}** (${v.category}, ${v.year}, ${v.aspectRatio}): ${v.description} — [Watch](https://www.youtube.com/watch?v=${v.youtubeId})`
  )
  .join('\n')}

## Experience & Training
${siteConfig.experience
  .map((e) => `- **${e.role}** at ${e.company} (${e.period}, ${e.location})`)
  .join('\n')}
${siteConfig.education
  .map((ed) => `- **${ed.degree}** — ${ed.institution} (${ed.year})`)
  .join('\n')}

## Contact
- **Email:** ${siteConfig.email}
- **Phone:** +91 ${siteConfig.phone}
- **Location:** ${siteConfig.location}, India
- **LinkedIn:** ${siteConfig.links.linkedin}
- **Availability:** ${siteConfig.status}
`;
}

function buildLlmsFullTxt() {
  const categories = projectCategories.filter((c) => c !== 'All');
  const groupedProjects = categories
    .map((cat) => {
      const items = projects.filter((p) => p.category === cat);
      const lines = items
        .map(
          (p) =>
            `- **${p.title}** (${p.projectType}, ${p.year}) — ${p.description}${
              p.youtubeId ? ` | Video: https://www.youtube.com/watch?v=${p.youtubeId}` : ''
            }`
        )
        .join('\n');
      return `### ${cat} (${items.length})\n${lines}`;
    })
    .join('\n\n');

  return `# ${siteConfig.name} — Complete Portfolio & Career Dossier

> ${siteConfig.role} | ${siteConfig.location}, India | ${SITE_URL}/

## Biography & Summary
${siteConfig.summary}

- **Current Status:** ${siteConfig.status}
- **Languages:** ${siteConfig.languages.map((l) => `${l.language} (${l.proficiency})`).join(', ')}
- **Email:** ${siteConfig.email}
- **Phone:** +91 ${siteConfig.phone}
- **LinkedIn:** ${siteConfig.links.linkedin}
- **Website:** ${SITE_URL}/
- **Projects Archive:** ${SITE_URL}/projects
- **Resume PDF:** ${SITE_URL}/Resume.pdf

## Skills & Production Pipeline
${siteConfig.skills
  .map(
    (s, idx) =>
      `### ${String(idx + 1).padStart(2, '0')}. ${s.category}\n${s.description}\n- Tools & Capabilities: ${s.items.join(', ')}`
  )
  .join('\n\n')}

## Work Experience
${siteConfig.experience
  .map(
    (e) =>
      `### ${e.role} — ${e.company}\n- **Period:** ${e.period}\n- **Location:** ${e.location}\n${e.highlights
        .map((h) => `- ${h}`)
        .join('\n')}`
  )
  .join('\n\n')}

## Education
${siteConfig.education
  .map((ed) => `- **${ed.degree}** — ${ed.institution}, ${ed.location} (${ed.year})`)
  .join('\n')}

## Featured Work ("The Dailies")
${dailiesVideos
  .map(
    (v, i) =>
      `${i + 1}. **${v.title}** (${v.category}, ${v.year}, ${v.aspectRatio}) — ${v.description} | Video: https://www.youtube.com/watch?v=${v.youtubeId}`
  )
  .join('\n')}

## Full Project Archive (${projects.length} Productions)

${groupedProjects}
`;
}

function buildHomeNoscript() {
  return `<noscript>
      <main style="max-width:960px;margin:0 auto;padding:48px 24px;color:#f5f5f5;font-family:system-ui,sans-serif;line-height:1.6;">
        <header>
          <p>${escapeHtml(siteConfig.role)} — ${escapeHtml(siteConfig.location)}, India</p>
          <h1>${escapeHtml(siteConfig.name)} — ${escapeHtml(siteConfig.role)}</h1>
          <p>${escapeHtml(siteConfig.summary)}</p>
          <nav aria-label="Primary">
            <a href="${SITE_URL}/">Home</a> |
            <a href="${SITE_URL}/projects">All ${projects.length} Projects</a> |
            <a href="${SITE_URL}/llms.txt">LLMs Context</a> |
            <a href="${escapeHtml(siteConfig.links.linkedin)}">LinkedIn</a>
          </nav>
        </header>
        <section>
          <h2>Featured AI Video &amp; Marketing Work</h2>
          <ul>
            ${dailiesVideos
              .map(
                (v) =>
                  `<li><strong>${escapeHtml(v.title)}</strong> (${escapeHtml(v.category)}, ${escapeHtml(v.year)}): ${escapeHtml(v.description)} — <a href="https://www.youtube.com/watch?v=${escapeHtml(v.youtubeId)}">Watch on YouTube</a></li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Skills &amp; Pipeline</h2>
          <ul>
            ${siteConfig.skills
              .map(
                (s) =>
                  `<li><strong>${escapeHtml(s.category)}:</strong> ${escapeHtml(s.description)} (${escapeHtml(s.items.join(', '))})</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Experience &amp; Education</h2>
          <ul>
            ${siteConfig.experience
              .map(
                (e) =>
                  `<li><strong>${escapeHtml(e.role)}</strong> at ${escapeHtml(e.company)} (${escapeHtml(e.period)})</li>`
              )
              .join('\n            ')}
            ${siteConfig.education
              .map(
                (ed) =>
                  `<li><strong>${escapeHtml(ed.degree)}</strong> — ${escapeHtml(ed.institution)} (${escapeHtml(ed.year)})</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
        <section>
          <h2>Contact</h2>
          <p>Email: <a href="mailto:${escapeHtml(siteConfig.email)}">${escapeHtml(siteConfig.email)}</a> | Phone: +91 ${escapeHtml(siteConfig.phone)}</p>
        </section>
      </main>
    </noscript>`;
}

function buildProjectsNoscript(title, description) {
  return `<noscript>
      <main style="max-width:960px;margin:0 auto;padding:48px 24px;color:#f5f5f5;font-family:system-ui,sans-serif;line-height:1.6;">
        <header>
          <p><a href="${SITE_URL}/">&larr; Back to Overview</a></p>
          <h1>${escapeHtml(title)}</h1>
          <p>${escapeHtml(description)}</p>
        </header>
        <section>
          <h2>All ${projects.length} Campaign &amp; AI Video Projects</h2>
          <ul>
            ${projects
              .map(
                (p) =>
                  `<li><strong>${escapeHtml(p.title)}</strong> [${escapeHtml(p.category)} · ${escapeHtml(p.year)}]: ${escapeHtml(p.description)}${
                    p.youtubeId
                      ? ` — <a href="https://www.youtube.com/watch?v=${escapeHtml(p.youtubeId)}">Watch</a>`
                      : ''
                  }</li>`
              )
              .join('\n            ')}
          </ul>
        </section>
      </main>
    </noscript>`;
}

function injectHeadAndNoscript(html, { jsonLd, noscriptHtml }) {
  let out = html;
  if (jsonLd) {
    const scriptTag = `    <script id="json-ld-ssr" type="application/ld+json">${safeJsonLd(jsonLd)}</script>\n  </head>`;
    out = out.replace('  </head>', scriptTag);
  }
  if (noscriptHtml) {
    out = out.replace('<div id="root"></div>', `<div id="root"></div>\n    ${noscriptHtml}`);
  }
  return out;
}

function replaceMetaOrLink(html, pattern, replacement) {
  return pattern.test(html) ? html.replace(pattern, replacement) : html;
}

function runPre() {
  fs.mkdirSync(PUBLIC_DIR, { recursive: true });
  fs.writeFileSync(path.join(PUBLIC_DIR, 'robots.txt'), buildRobotsTxt(), 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), buildSitemapXml(), 'utf8');

  const llmsContent = buildLlmsTxt();
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms.txt'), llmsContent, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llm.txt'), llmsContent, 'utf8');
  fs.writeFileSync(path.join(PUBLIC_DIR, 'llms-full.txt'), buildLlmsFullTxt(), 'utf8');
  console.log('Generated public/robots.txt, public/sitemap.xml, public/llms.txt, public/llm.txt, public/llms-full.txt');
}

function runPost() {
  const indexHtmlPath = path.join(DIST_DIR, 'index.html');
  const baseHtml = fs.readFileSync(indexHtmlPath, 'utf8');

  // 1. Enrich dist/index.html with static JSON-LD + semantic <noscript> summary
  const homeHtml = injectHeadAndNoscript(baseHtml, {
    jsonLd: buildHomeSchema(),
    noscriptHtml: buildHomeNoscript(),
  });
  fs.writeFileSync(indexHtmlPath, homeHtml, 'utf8');

  // 2. Generate route-specific dist/projects/index.html
  const projectsTitle = `Projects & Campaigns — ${siteConfig.name}`;
  const projectsDesc = `Browse ${projects.length} AI video commercials, brand films, fashion reels, food & retail campaigns, and AI influencer productions by ${siteConfig.name}.`;
  const projectsUrl = `${SITE_URL}/projects`;

  let projectsHtml = baseHtml;
  projectsHtml = replaceMetaOrLink(projectsHtml, /<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(projectsTitle)}</title>`);
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<link rel="canonical" href="[^"]*"\s*\/?>/,
    `<link rel="canonical" href="${projectsUrl}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="description" content="[^"]*"\s*\/?>/,
    `<meta name="description" content="${escapeHtml(projectsDesc)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="keywords" content="[^"]*"\s*\/?>/,
    `<meta name="keywords" content="Faijas P projects, AI video commercials, brand films, AI influencer reels, digital marketing campaigns, Wayanad, Kerala" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta property="og:url" content="[^"]*"\s*\/?>/,
    `<meta property="og:url" content="${projectsUrl}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta property="og:title" content="[^"]*"\s*\/?>/,
    `<meta property="og:title" content="${escapeHtml(projectsTitle)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta property="og:description" content="[^"]*"\s*\/?>/,
    `<meta property="og:description" content="${escapeHtml(projectsDesc)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta property="og:image:alt" content="[^"]*"\s*\/?>/,
    `<meta property="og:image:alt" content="${escapeHtml(projectsTitle)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="twitter:url" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:url" content="${projectsUrl}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="twitter:title" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:title" content="${escapeHtml(projectsTitle)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="twitter:description" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:description" content="${escapeHtml(projectsDesc)}" />`
  );
  projectsHtml = replaceMetaOrLink(
    projectsHtml,
    /<meta name="twitter:image:alt" content="[^"]*"\s*\/?>/,
    `<meta name="twitter:image:alt" content="${escapeHtml(projectsTitle)}" />`
  );

  projectsHtml = injectHeadAndNoscript(projectsHtml, {
    jsonLd: buildProjectsSchema(),
    noscriptHtml: buildProjectsNoscript(projectsTitle, projectsDesc),
  });

  const distProjectsDir = path.join(DIST_DIR, 'projects');
  fs.mkdirSync(distProjectsDir, { recursive: true });
  fs.writeFileSync(path.join(distProjectsDir, 'index.html'), projectsHtml, 'utf8');

  // 3. Generate dist/404.html with noindex to prevent soft-404 indexing
  let notFoundHtml = baseHtml;
  notFoundHtml = replaceMetaOrLink(
    notFoundHtml,
    /<title>[\s\S]*?<\/title>/,
    `<title>Page Not Found (404) — ${escapeHtml(siteConfig.name)}</title>`
  );
  notFoundHtml = replaceMetaOrLink(notFoundHtml, /\s*<link rel="canonical" href="[^"]*"\s*\/?>/, '');
  notFoundHtml = replaceMetaOrLink(
    notFoundHtml,
    /<meta name="robots" content="[^"]*"\s*\/?>/,
    `<meta name="robots" content="noindex, nofollow" />`
  );
  notFoundHtml = replaceMetaOrLink(
    notFoundHtml,
    /<meta name="googlebot" content="[^"]*"\s*\/?>/,
    `<meta name="googlebot" content="noindex, nofollow" />`
  );
  notFoundHtml = injectHeadAndNoscript(notFoundHtml, {
    jsonLd: null,
    noscriptHtml: `<noscript><main style="max-width:640px;margin:64px auto;padding:24px;color:#f5f5f5;font-family:system-ui,sans-serif;"><h1>404 — Page Not Found</h1><p><a href="${SITE_URL}/">Return to ${escapeHtml(siteConfig.name)} Portfolio</a></p></main></noscript>`,
  });
  fs.writeFileSync(path.join(DIST_DIR, '404.html'), notFoundHtml, 'utf8');

  console.log('Generated SEO-ready dist/index.html, dist/projects/index.html, and dist/404.html');
}

const mode = process.argv.includes('--post') ? 'post' : process.argv.includes('--pre') ? 'pre' : 'both';
if (mode === 'pre' || mode === 'both') runPre();
if (mode === 'post' || mode === 'both') runPost();
