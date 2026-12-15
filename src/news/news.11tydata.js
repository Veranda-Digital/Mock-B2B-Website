// Applies to every article in src/news/.
const isUnpublished = (data) =>
  Boolean(data.draft) || (Boolean(data.status) && data.status !== "published");

export default {
  layout: "layouts/news-article.njk",
  tags: "news",
  pageClass: "news-article",
  eleventyComputed: {
    // Unpublished articles (e.g. status: pending, status: staging, or draft: true)
    // stay in the repo but are excluded from collections and never written to _site/.
    permalink: (data) => (isUnpublished(data) ? false : data.permalink),
    eleventyExcludeFromCollections: (data) =>
      isUnpublished(data) ? true : data.eleventyExcludeFromCollections,
    // "<title> | Veranda Digital" for the browser tab and social cards.
    seoTitle: (data) => `${data.title} | Veranda Digital`,
    ogImage: (data) => data.heroImage,
    ogType: () => "article",
  },
};
