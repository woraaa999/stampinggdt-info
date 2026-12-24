export default function () {
  return {
    eleventyComputed: {
      permalink: (data) => {
        if (data.pubDate && new Date(data.pubDate) > new Date()) {
          return false;
        }
        if (data.customPath) {
          const clean = String(data.customPath).replace(/^\/+|\/+$/g, '');
          return `/${clean}/index.html`;
        }
        return `/articles/${data.page.fileSlug}/index.html`;
      },
      eleventyExcludeFromCollections: (data) =>
        Boolean(data.pubDate && new Date(data.pubDate) > new Date()),
      ogImage: (data) => data.ogImage || '/images/og-default.jpg',
    },
  };
}
