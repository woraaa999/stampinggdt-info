import fs from 'node:fs';
import path from 'node:path';
import markdownIt from 'markdown-it';
import markdownItAnchor from 'markdown-it-anchor';

function decodeHtmlEntities(str) {
  return String(str || '')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&mdash;/g, '—')
    .replace(/&ndash;/g, '–')
    .replace(/&rarr;/g, '->')
    .replace(/&plusmn;/g, '+/-')
    .replace(/&middot;/g, '·');
}

function stripAndCountWords(text) {
  const clean = decodeHtmlEntities(
    String(text || '')
      .replace(/<p[^>]*data-nosnippet[^>]*>.*?<\/p>/gis, ' ')
      .replace(/<[^>]+>/g, ' ')
  )
    .replace(/\s+/g, ' ')
    .trim();
  return clean ? clean.split(' ').length : 0;
}

function computeFullArticleWords(data, contentHtml) {
  const faqText = (data.faqs || []).map((f) => `${f.q} ${f.a}`).join(' ');
  const citText = (data.citations || []).map((c) => `${c.code} ${c.title} ${c.publisher}`).join(' ');
  const combined = `${data.title || ''} Metrology Brief ${data.takeaway || ''} ${data.figcaption || ''} ${contentHtml || ''} Technical FAQ ${faqText} Standards & Regulatory Citations ${citText}`;
  return stripAndCountWords(combined);
}

function orgNode(site) {
  return {
    '@type': 'Organization',
    '@id': site.orgId,
    name: site.brand,
    url: site.origin,
    email: site.email,
    description: site.tagline,
    logo: {
      '@type': 'ImageObject',
      url: site.logoUrl,
      width: 512,
      height: 512,
    },
  };
}

export default function (eleventyConfig) {
  const md = markdownIt({
    html: true,
    linkify: false,
    typographer: false,
  }).use(markdownItAnchor, { level: [2, 3] });

  // Wrap Markdown tables automatically in .gdt-grid-scroll with scope="col"
  const defaultTableOpen =
    md.renderer.rules.table_open ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  const defaultTableClose =
    md.renderer.rules.table_close ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));
  const defaultThOpen =
    md.renderer.rules.th_open ||
    ((tokens, idx, options, env, self) => self.renderToken(tokens, idx, options));

  md.renderer.rules.table_open = (tokens, idx, options, env, self) => {
    return '<div class="gdt-grid-scroll">' + defaultTableOpen(tokens, idx, options, env, self);
  };
  md.renderer.rules.table_close = (tokens, idx, options, env, self) => {
    return (
      defaultTableClose(tokens, idx, options, env, self) +
      '</div><p class="gdt-swipe-cue" data-nosnippet>Drag table track horizontally for full datum columns.</p>'
    );
  };
  md.renderer.rules.th_open = (tokens, idx, options, env, self) => {
    tokens[idx].attrSet('scope', 'col');
    return defaultThOpen(tokens, idx, options, env, self);
  };

  eleventyConfig.setLibrary('md', md);

  eleventyConfig.addPassthroughCopy({ 'src/static/favicon.svg': 'favicon.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/static/favicon-32x32.png': 'favicon-32x32.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/apple-touch-icon.png': 'apple-touch-icon.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/icon-192.png': 'icon-192.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/icon-512.png': 'icon-512.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/robots.txt': 'robots.txt' });
  eleventyConfig.addPassthroughCopy({ 'src/static/869e9413be60ccabe57e9c7900ff4ab5.txt': '869e9413be60ccabe57e9c7900ff4ab5.txt' });
  eleventyConfig.addPassthroughCopy({ 'src/static/googlee12af632446b42d3.html': 'googlee12af632446b42d3.html' });
  eleventyConfig.addPassthroughCopy({ 'src/static/_headers': '_headers' });
  eleventyConfig.addPassthroughCopy({ 'src/static/css': 'css' });
  eleventyConfig.addPassthroughCopy({ 'src/static/js': 'js' });
  eleventyConfig.addPassthroughCopy({ 'src/static/images': 'images' });
  eleventyConfig.addPassthroughCopy({ 'src/static/charts': 'charts' });

  eleventyConfig.addCollection('articles', (collectionApi) => {
    const now = new Date();
    const previewFuture = process.env.PREVIEW_FUTURE === '1';
    return collectionApi
      .getFilteredByGlob('src/articles/*.md')
      .filter((a) => previewFuture || !a.data.pubDate || new Date(a.data.pubDate) <= now)
      .sort((a, b) => new Date(b.data.pubDate) - new Date(a.data.pubDate));
  });

  eleventyConfig.addFilter('wordCount', (htmlContent) => stripAndCountWords(htmlContent));

  eleventyConfig.addFilter('articleWordCount', (article, contentHtml) => {
    if (!article || !article.data) return stripAndCountWords(contentHtml);
    return computeFullArticleWords(article.data, contentHtml);
  });

  eleventyConfig.addFilter('plainText', (htmlContent) => {
    if (!htmlContent) return '';
    return decodeHtmlEntities(String(htmlContent).replace(/<[^>]+>/g, ' '))
      .replace(/\s+/g, ' ')
      .trim();
  });

  eleventyConfig.addFilter('isoDate', (val) => {
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? '2026-12-24T00:00:00Z' : d.toISOString().replace('.000Z', 'Z');
  });

  eleventyConfig.addFilter('shortDate', (val) => {
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? '2026-12-24' : d.toISOString().slice(0, 10);
  });

  eleventyConfig.addFilter('dotDate', (val) => {
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? '2026.12.24' : d.toISOString().slice(0, 10).replace(/-/g, '.');
  });

  eleventyConfig.addFilter('rfc822Date', (val) => {
    const d = new Date(val);
    return Number.isNaN(d.getTime()) ? new Date('2026-12-24T00:00:00Z').toUTCString() : d.toUTCString();
  });

  eleventyConfig.addFilter('xmlEscape', (val) => {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&apos;');
  });

  eleventyConfig.addFilter('getChartSummary', (slug) => {
    try {
      const fp = path.join(process.cwd(), 'data', 'charts', `${slug}.json`);
      if (!fs.existsSync(fp)) return null;
      const raw = JSON.parse(fs.readFileSync(fp, 'utf-8'));
      const xs = Array.isArray(raw.x_values) ? raw.x_values : [];
      const series = Array.isArray(raw.series) ? raw.series : [];
      if (!xs.length || !series.length) return null;
      const n = xs.length;
      const idxs =
        n <= 5
          ? xs.map((_, i) => i)
          : Array.from(new Set([0, Math.floor((n - 1) * 0.25), Math.floor((n - 1) * 0.5), Math.floor((n - 1) * 0.75), n - 1]));
      return {
        title: raw.chart_title || slug,
        xLabel: raw.x_label || 'Parameter',
        yLabel: raw.y_label || 'Value',
        thresholdLabel: raw.threshold?.label || '',
        headers: [raw.x_label || 'Point', ...series.map((s) => s.name)],
        rows: idxs.map((idx) => [xs[idx], ...series.map((s) => (s.values?.[idx] !== undefined ? s.values[idx] : '--'))]),
      };
    } catch {
      return null;
    }
  });

  eleventyConfig.addFilter('buildArticleJsonLd', (article, contentHtml, site, authors) => {
    if (!article || !article.data) {
      return '{}';
    }
    const data = article.data;
    const author = authors[data.authorId] || authors['metrology-dfm-desk'];
    const pageUrl = `${site.origin}${article.url}`;
    const aboutUrl = `${site.origin}/about/`;
    const words = computeFullArticleWords(data, contentHtml);

    const payload = {
      '@context': 'https://schema.org',
      '@graph': [
        orgNode(site),
        {
          '@type': 'TechArticle',
          '@id': `${pageUrl}#article`,
          headline: data.title,
          description: data.description,
          datePublished: new Date(data.pubDate).toISOString(),
          dateModified: new Date(data.updatedDate || data.pubDate).toISOString(),
          wordCount: words,
          inLanguage: 'en-US',
          mainEntityOfPage: pageUrl,
          image: [`${site.origin}${data.chartImage}`, `${site.origin}${data.ogImage}`],
          author: {
            '@type': 'Organization',
            name: author.name,
            url: aboutUrl,
          },
          publisher: { '@id': site.orgId },
          citation: (data.citations || []).map((c) => ({
            '@type': 'CreativeWork',
            name: c.title,
            publisher: c.publisher,
            url: c.url,
          })),
        },
        {
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Index', item: site.origin },
            { '@type': 'ListItem', position: 2, name: data.title, item: pageUrl },
          ],
        },
        {
          '@type': 'FAQPage',
          mainEntity: (data.faqs || []).map((f) => ({
            '@type': 'Question',
            name: f.q,
            acceptedAnswer: {
              '@type': 'Answer',
              text: f.a,
            },
          })),
        },
      ],
    };
    return JSON.stringify(payload);
  });

  eleventyConfig.addFilter('buildHomeJsonLd', (site) => {
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [
        orgNode(site),
        {
          '@type': 'WebSite',
          '@id': `${site.origin}/#website`,
          name: site.brand,
          url: site.origin,
          description: site.tagline,
          inLanguage: 'en-US',
          publisher: { '@id': site.orgId },
        },
      ],
    });
  });

  eleventyConfig.addFilter('buildPageJsonLd', (pageUrlPath, pageTitle, pageDesc, schemaType, site) => {
    const fullUrl = `${site.origin}${pageUrlPath || '/'}`;
    const typeName = schemaType || 'WebPage';
    const node = {
      '@type': typeName,
      '@id': `${fullUrl}#page`,
      url: fullUrl,
      name: pageTitle || site.brand,
      description: pageDesc || site.tagline,
      inLanguage: 'en-US',
      publisher: { '@id': site.orgId },
    };
    if (typeName === 'WebApplication') {
      node.applicationCategory = 'EngineeringApplication';
      node.operatingSystem = 'Web Browser';
      node.offers = { '@type': 'Offer', price: '0', priceCurrency: 'USD' };
    } else if (typeName === 'AboutPage' || typeName === 'ContactPage') {
      node.mainEntity = { '@id': site.orgId };
    }
    return JSON.stringify({
      '@context': 'https://schema.org',
      '@graph': [orgNode(site), node],
    });
  });

  eleventyConfig.addFilter('findBySlug', (articles, slug) => {
    return (articles || []).find((item) => item.fileSlug === slug);
  });

  return {
    dir: {
      input: 'src',
      output: '_site',
      includes: '_includes',
      data: '_data',
    },
    htmlTemplateEngine: 'njk',
    markdownTemplateEngine: 'njk',
  };
}
