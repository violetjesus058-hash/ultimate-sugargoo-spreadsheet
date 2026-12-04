import { defineConfig } from 'vitepress'
const hostname = 'https://ultimate-sugargoo-spreadsheet.com'
const siteName = "Ultimate Sugargoo Spreadsheet"
const siteTitle = "Ultimate Sugargoo Spreadsheet 2027: 14,700+ Category Finds"
const siteDescription = "The full Sugargoo spreadsheet index for 2027: 14,700+ finds by category, price band, season, use case and brand, with sizing, cost and link-check guides."

// Canonical policy: root is "/", every other page has NO trailing slash
// (matches cleanUrls output, sitemap entries and Cloudflare Pages serving).
function pagePath(relativePath) {
  let p = relativePath
  if (p.endsWith('index.md')) p = p.slice(0, -8)
  else if (p.endsWith('.md')) p = p.slice(0, -3)
  if (p.endsWith('/')) p = p.slice(0, -1)
  return p ? '/' + p : '/'
}

export default defineConfig({
  title: siteTitle,
  titleTemplate: false,
  description: siteDescription,
  lang: 'en-US',
  cleanUrls: true,
  srcExclude: ['README.md'],
  head: [
    ['link', { rel: 'icon', type: 'image/png', href: '/favicon.png' }],
    ['link', { rel: 'apple-touch-icon', href: '/favicon.png' }],
    ['meta', { name: 'theme-color', content: '#0b7285' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { property: 'og:site_name', content: siteName }],
    ['meta', { property: 'og:image', content: `${hostname}/favicon.png` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ],
  transformHead({ pageData, title, description }) {
    if (pageData.isNotFound || pageData.relativePath === '404.md') return []
    const url = hostname + pagePath(pageData.relativePath)
    const desc = pageData.frontmatter.description || description || siteDescription
    return [
      ...(pageData.relativePath === 'index.md'
        ? [['meta', { name: 'google-site-verification', content: 'cp4t8EntfiGABltEYl_llaKIiusCUi18lExEHCdx0Tg' }]]
        : []),
      ['link', { rel: 'canonical', href: url }],
      ['meta', { property: 'og:title', content: title }],
      ['meta', { property: 'og:description', content: desc }],
      ['meta', { property: 'og:url', content: url }],
      ['meta', { name: 'twitter:title', content: title }],
      ['meta', { name: 'twitter:description', content: desc }],
    ]
  },
  themeConfig: {
    logo: { src: '/favicon.png', alt: "Ultimate Sugargoo Spreadsheet logo" },
    siteTitle: siteName,
    nav: [
      { text: "Index", link: "/" },
      { text: "Categories", link: "/#categories" },
      { text: "Seasons", link: "/#seasons" },
      { text: "Use cases", link: "/#uses" },
      { text: "Brands", link: "/#brands" },
      { text: "All Finds", link: "https://productsite-8wf.pages.dev/?view=styles&platform=sugargoo&utm_source=ultimate_sugargoo&utm_medium=referral&utm_campaign=nav", target: '_blank', rel: 'nofollow sponsored noopener noreferrer' },
      { text: "Guide", link: "/guide" },
      { text: "Discord", link: "https://discord.gg/jtc399kUQV", target: '_blank', rel: 'nofollow noopener noreferrer' },
      { text: "Privacy", link: "/privacy-policy" }
    ],
    sidebar: false,
    outline: false,
  },
  sitemap: { hostname },
})
