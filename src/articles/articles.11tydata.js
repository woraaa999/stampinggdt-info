export default function () {
  return {
    eleventyComputed: {
      permalink: (data) => {
        if (process.env.PREVIEW_FUTURE !== '1' && data.pubDate && new Date(data.pubDate) > new Date()) {
          return false;
        }
        if (data.customPath) {
          const clean = String(data.customPath).replace(/^\/+|\/+$/g, '');
          return `/${clean}/index.html`;
        }
        return `/articles/${data.page.fileSlug}/index.html`;
      },
      eleventyExcludeFromCollections: (data) =>
        process.env.PREVIEW_FUTURE !== '1' && Boolean(data.pubDate && new Date(data.pubDate) > new Date()),
      ogImage: (data) => data.ogImage || '/images/og-default.jpg',
    },
  };
}
