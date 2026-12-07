#!/usr/bin/env node

const fs = require('fs')
const path = require('path')

const rootDir = path.resolve(__dirname, '..')
const publicDir = path.join(rootDir, 'public')
const buildDir = path.join(rootDir, 'build')
const eventsDir = path.join(publicDir, 'data', 'events')
const collectionsDir = path.join(publicDir, 'data', 'collections')
const townsPath = path.join(rootDir, 'src', 'towns.json')
const siteConfigPath = path.join(rootDir, 'config', 'site.json')
const realtorRoutes = require('../src/data/realtorRoutes.json')
const { loadPublishedInsights } = require('./utils/publishedInsights')
const { loadPublicCollections } = require('./utils/publicCollections')

function loadJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) return fallback
  try {
    const raw = fs.readFileSync(filePath, 'utf8')
    return JSON.parse(raw)
  } catch (error) {
    console.warn(`[generate-sitemap] Failed to parse ${path.relative(rootDir, filePath)}: ${error.message}`)
    return fallback
  }
}

function loadEvents(dirPath) {
  if (!fs.existsSync(dirPath)) return []
  const files = fs.readdirSync(dirPath).filter((name) => name.endsWith('.json'))
  const events = []
  for (const file of files) {
    const fullPath = path.join(dirPath, file)
    try {
      const event = JSON.parse(fs.readFileSync(fullPath, 'utf8'))
      if (!event.slug) {
        event.slug = file.replace(/\.json$/i, '')
      }
      events.push(event)
    } catch (error) {
      console.warn(`[generate-sitemap] Skipping event ${file}: ${error.message}`)
    }
  }
  return events
}

function buildAbsoluteUrl(origin, relativePath) {
  const normalizedPath = relativePath.startsWith('/') ? relativePath : `/${relativePath}`
  return `${origin.replace(/\/$/, '')}${normalizedPath}`
}

function escapeXml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&apos;',
  }[character]))
}

function sanitizeDate(value) {
  if (!value) return ''
  const parsed = new Date(value)
  if (Number.isNaN(parsed.getTime())) return ''
  return parsed.toISOString()
}

function writeFileIfPossible(targetPath, contents) {
  try {
    fs.mkdirSync(path.dirname(targetPath), { recursive: true })
    fs.writeFileSync(targetPath, contents, 'utf8')
    return true
  } catch (error) {
    console.warn(`[generate-sitemap] Failed to write ${path.relative(rootDir, targetPath)}: ${error.message}`)
    return false
  }
}

function main() {
  const siteConfig = loadJson(siteConfigPath, {}) || {}
  const origin =
    (typeof siteConfig.siteOrigin === 'string' && siteConfig.siteOrigin.trim()) ||
    (typeof process.env.SITE_ORIGIN === 'string' && process.env.SITE_ORIGIN.trim()) ||
    'https://northsidegta.ca'
  const includeArchive = siteConfig.includeEventsArchiveInSitemap !== false

  const staticRoutes = [
    { path: '/holiday-guide/2026/', changefreq: 'weekly', priority: '0.7' },
    { path: '/toronto-movers', changefreq: 'monthly', priority: '0.8' },
    { path: '/golf-course-living/', changefreq: 'monthly', priority: '0.8' },
    { path: '/uxbridge-golf-living/', changefreq: 'monthly', priority: '0.8' },
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/buyers', changefreq: 'weekly', priority: '0.9' },
    { path: '/moving-to-georgina-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-east-gwillimbury-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-uxbridge-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-newmarket-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-aurora-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-stouffville-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/moving-to-port-perry-scugog-from-toronto', changefreq: 'monthly', priority: '0.8' },
    { path: '/sellers', changefreq: 'weekly', priority: '0.9' },
    { path: '/what-my-home-buys', changefreq: 'monthly', priority: '0.9' },
    { path: '/play-your-budget', changefreq: 'weekly', priority: '0.9' },
    { path: '/good-good', changefreq: 'monthly', priority: '0.6' },
    { path: '/homeanalysis', changefreq: 'monthly', priority: '0.7' },
    { path: '/communities', changefreq: 'monthly', priority: '0.8' },
    { path: '/about', changefreq: 'yearly', priority: '0.5' },
    { path: '/agents/matthew-mulhall', changefreq: 'yearly', priority: '0.7' },
    { path: '/agents/landon-mulhall', changefreq: 'yearly', priority: '0.7' },
    { path: '/contact', changefreq: 'yearly', priority: '0.5' },
    { path: '/community', changefreq: 'daily', priority: '0.8' },
    { path: '/insights', changefreq: 'weekly', priority: '0.8' },
    { path: '/media', changefreq: 'weekly', priority: '0.6' },
    { path: '/tastehub', changefreq: 'weekly', priority: '0.7' },
    { path: '/neighbourhood-guide', changefreq: 'monthly', priority: '0.8' },
    { path: '/life/', changefreq: 'weekly', priority: '0.7' },
  ]

  for (const { path, status } of realtorRoutes) {
    if (status === 'published') staticRoutes.push({ path, changefreq: 'monthly', priority: '0.8' })
  }

  if (includeArchive) {
    staticRoutes.push({ path: '/events/archive', changefreq: 'weekly', priority: '0.5' })
  }

  const towns = loadJson(townsPath, []) || []
  towns
    .map((town) => (typeof town === 'object' ? town.slug : null))
    .filter((slug) => typeof slug === 'string' && slug.trim())
    .forEach((slug) => {
      staticRoutes.push({ path: `/communities/${slug.trim()}`, changefreq: 'monthly', priority: '0.8' })
    })

  const collections = loadPublicCollections(collectionsDir, { caller: 'generate-sitemap' })
  collections.forEach(({ slug }) => {
    staticRoutes.push({ path: `/collections/${slug}`, changefreq: 'monthly', priority: '0.6' })
  })

  const insights = loadPublishedInsights(publicDir, 'generate-sitemap')
  insights.forEach((insight) => {
    staticRoutes.push({
      path: `/insights/${insight.slug}`,
      changefreq: 'monthly',
      priority: '0.6',
      lastmod: sanitizeDate(insight.updatedAt || insight.publishDate || insight.date),
    })
  })

  const events = loadEvents(eventsDir)
  const eventEntries = events
    .filter((event) => {
      if (!event || typeof event.slug !== 'string' || !event.slug.trim()) return false
      const status = typeof event.status === 'string' ? event.status.trim().toLowerCase() : ''
      const hidden = Boolean(event.hidden)
      const archived = Boolean(event.archived) || status === 'archived'
      const publishable = status === 'published' || archived
      return publishable && !hidden
    })
    .map((event) => ({
      path: `/events/${event.slug.trim()}`,
      changefreq: 'monthly',
      priority: '0.4',
      lastmod: sanitizeDate(event.updatedAt || event.endDate || event.startDate),
    }))

  const entries = [...staticRoutes, ...eventEntries]

  const seen = new Set()
  const urlElements = entries
    .filter((entry) => {
      if (!entry || typeof entry.path !== 'string') return false
      const key = entry.path
      if (seen.has(key)) return false
      seen.add(key)
      return true
    })
    .map((entry) => {
      const parts = [
        '  <url>',
        `    <loc>${escapeXml(buildAbsoluteUrl(origin, entry.path))}</loc>`,
      ]
      if (entry.changefreq) parts.push(`    <changefreq>${entry.changefreq}</changefreq>`)
      if (entry.priority) parts.push(`    <priority>${entry.priority}</priority>`)
      if (entry.lastmod) parts.push(`    <lastmod>${entry.lastmod}</lastmod>`)
      parts.push('  </url>')
      return parts.join('\n')
    })

  const sitemap = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    '',
    ...urlElements,
    '',
    '</urlset>',
    '',
  ].join('\n')

  const publicTarget = path.join(publicDir, 'sitemap.xml')
  const buildTarget = path.join(buildDir, 'sitemap.xml')

  const wrotePublic = writeFileIfPossible(publicTarget, sitemap)
  let wroteBuild = false
  if (fs.existsSync(buildDir)) {
    wroteBuild = writeFileIfPossible(buildTarget, sitemap)
  }

  if (wrotePublic || wroteBuild) {
    console.log(
      `[generate-sitemap] Updated sitemap with ${urlElements.length} entries → ${path.relative(rootDir, publicTarget)}`
    )
  } else {
    process.exitCode = 1
  }
}

main()
