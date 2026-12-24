import markdownIt from 'markdown-it';
import markdownItAnchor from 'markdown-it-anchor';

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
      '</div><p class="gdt-swipe-cue" data-nosnippet>Swipe horizontally to inspect full metrology table &rarr;</p>'
    );
  };
  md.renderer.rules.th_open = (tokens, idx, options, env, self) => {
    tokens[idx].attrSet('scope', 'col');
    return defaultThOpen(tokens, idx, options, env, self);
  };

  eleventyConfig.setLibrary('md', md);

  // Passthrough static assets to root and asset paths
  eleventyConfig.addPassthroughCopy({ 'src/static/favicon.svg': 'favicon.svg' });
  eleventyConfig.addPassthroughCopy({ 'src/static/favicon-32x32.png': 'favicon-32x32.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/apple-touch-icon.png': 'apple-touch-icon.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/icon-192.png': 'icon-192.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/icon-512.png': 'icon-512.png' });
  eleventyConfig.addPassthroughCopy({ 'src/static/robots.txt': 'robots.txt' });
  eleventyConfig.addPassthroughCopy({ 'src/static/_headers': '_headers' });
  eleventyConfig.addPassthroughCopy({ 'src/static/css': 'css' });
  eleventyConfig.addPassthroughCopy({ 'src/static/js': 'js' });
  eleventyConfig.addPassthroughCopy({ 'src/static/images': 'images' });
  eleventyConfig.addPassthroughCopy({ 'src/static/charts': 'charts' });

  eleventyConfig.addCollection('articles', (collectionApi) => {
    return collectionApi
      .getFilteredByGlob('src/articles/*.md')
      .sort((a, b) => new Date(b.data.pubDate) - new Date(a.data.pubDate));
  });

  eleventyConfig.addFilter('wordCount', (htmlContent) => {
    if (!htmlContent) return 0;
    const text = String(htmlContent)
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    return text ? text.split(' ').length : 0;
  });

  eleventyConfig.addFilter('plainText', (htmlContent) => {
    if (!htmlContent) return '';
    return String(htmlContent)
      .replace(/<[^>]+>/g, ' ')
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

  eleventyConfig.addFilter('buildArticleJsonLd', (article, contentHtml, site, authors) => {
    const data = article.data;
    const author = authors[data.authorId] || authors['metrology-dfm-desk'];
    const pageUrl = `${site.origin}${article.url}`;
    const aboutUrl = `${site.origin}/about/`;
    const words = String(contentHtml || '')
      .replace(/<[^>]+>/g, ' ')
      .replace(/\s+/g, ' ')
      .trim()
      .split(' ')
      .filter(Boolean).length;

    const payload = {
      '@context': 'https://schema.org',
      '@graph': [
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
          publisher: {
            '@type': 'Organization',
            name: site.brand,
            url: site.origin,
            logo: {
              '@type': 'ImageObject',
              url: site.logoUrl,
              width: 512,
              height: 512,
            },
          },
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
      '@type': 'WebSite',
      name: site.brand,
      url: site.origin,
      description: site.tagline,
      publisher: {
        '@type': 'Organization',
        name: site.brand,
        url: site.origin,
        email: site.email,
        logo: {
          '@type': 'ImageObject',
          url: site.logoUrl,
          width: 512,
          height: 512,
        },
      },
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
