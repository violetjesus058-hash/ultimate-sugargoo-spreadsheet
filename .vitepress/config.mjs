import { defineConfig } from 'vitepress'
const hostname = 'https://ultimate-sugargoo-spreadsheet.com'
const siteTitle = "Ultimate Sugargoo Spreadsheet | Full Category, Price, Season & Brand Index"
const siteDescription = "The complete Sugargoo index: every category by price band, season, use case, sort order and brand, with 14,000+ style records behind one set of filter links."
export default defineConfig({
  title: siteTitle,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: 'with-subfolders',
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#0b7285' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:title', content: siteTitle }],
    ['meta', { property: 'og:description', content: siteDescription }],
    ['meta', { property: 'og:url', content: hostname }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
    ['meta', { name: 'twitter:title', content: siteTitle }],
    ['meta', { name: 'twitter:description', content: siteDescription }],
  ],
  themeConfig: {
    logo: '/favicon.png',
    siteTitle: "Ultimate Sugargoo Spreadsheet",
    nav: [
      { text: "Index", link: "/" },
      { text: "Categories", link: "/#categories" },
      { text: "Seasons", link: "/#seasons" },
      { text: "Use cases", link: "/#uses" },
      { text: "Brands", link: "/#brands" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo" },
      { text: "Privacy", link: "/privacy-policy/" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
