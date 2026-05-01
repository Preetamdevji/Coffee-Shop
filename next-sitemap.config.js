/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || "https://roasted-and-co-cafe.vercel.app",
  generateRobotsTxt: true,
  outDir: "./out",

  robotsTxtOptions: {
    policies: [
      { userAgent: "*", allow: "/" },
    ],
  },

  transform: async (config, path) => {
    if (path === "/") {
      return { loc: path, changefreq: "weekly", priority: 1.0, lastmod: new Date().toISOString() };
    }
    if (path === "/menu") {
      return { loc: path, changefreq: "weekly", priority: 0.9, lastmod: new Date().toISOString() };
    }
    if (["/about", "/contact"].includes(path)) {
      return { loc: path, changefreq: "monthly", priority: 0.7, lastmod: new Date().toISOString() };
    }
    return { loc: path, changefreq: "monthly", priority: 0.5, lastmod: new Date().toISOString() };
  },
};
