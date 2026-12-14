import { HtmlBasePlugin } from "@11ty/eleventy";

export default function (eleventyConfig) {
  eleventyConfig.addPlugin(HtmlBasePlugin);

  // Public site files only. src/assets/video/sources holds the original clips
  // and is kept in the repo, but not published.
  eleventyConfig.addPassthroughCopy({
    "src/assets/css": "assets/css",
    "src/assets/js": "assets/js",
    "src/assets/images": "assets/images",
    "src/assets/illustrations": "assets/illustrations",
    "src/assets/video/hero": "assets/video/hero",
  });
  eleventyConfig.addWatchTarget("src/assets/");

  eleventyConfig.addFilter("year", () => new Date().getFullYear());

  // Escapes text and keeps hyphenated words (e.g. "last-mile") from wrapping at the hyphen.
  const htmlEscapes = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  eleventyConfig.addFilter("keepHyphenated", (text = "") =>
    String(text)
      .replace(/[&<>"']/g, (c) => htmlEscapes[c])
      .replace(/\b\w+(?:-\w+)+\b/g, (word) => `<span class="nowrap">${word}</span>`)
  );

  // ---- News ----
  // Newest first. Articles live in src/news/ and are tagged "news" by news.11tydata.js.
  const isPublishedNews = (item) =>
    !item.data.draft && (!item.data.status || item.data.status === "published");

  eleventyConfig.addCollection("publishedNews", (api) =>
    api
      .getFilteredByTag("news")
      .filter(isPublishedNews)
      .sort((a, b) => b.date - a.date)
  );

  // Distinct article types (Press Release, Article, ...) for the filter.
  eleventyConfig.addCollection("newsTypes", (api) => {
    const counts = new Map();
    api
      .getFilteredByTag("news")
      .filter(isPublishedNews)
      .forEach((item) => {
        const type = item.data.newsType || "News";
        counts.set(type, (counts.get(type) || 0) + 1);
      });
    return [...counts].map(([name, count]) => ({ name, count })).sort((a, b) => a.name.localeCompare(b.name));
  });

  // "March 30, 2026" — dates are written as plain days, so format them in UTC.
  eleventyConfig.addFilter("longDate", (date) =>
    new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("shortDate", (date) =>
    new Date(date).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" })
  );
  eleventyConfig.addFilter("isoDate", (date) => new Date(date).toISOString().slice(0, 10));

  // Whole minutes to read an article, from the rendered page content (~220 wpm).
  eleventyConfig.addFilter("readingTime", (html = "") => {
    const words = String(html).replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 220));
  });


  return {
    // Set by the GitHub Pages workflow (e.g. "/Mock-B2B-Website/"); "/" for local dev.
    pathPrefix: process.env.ELEVENTY_PATH_PREFIX || "/",
    dir: {
      input: "src",
      includes: "_includes",
      data: "_data",
      output: "_site",
    },
    templateFormats: ["njk", "md", "html"],
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}
