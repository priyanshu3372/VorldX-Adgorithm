import { Helmet } from 'react-helmet-async'
import { SITE_URL, DEFAULT_OG_IMAGE } from '../config/site'

const SITE = SITE_URL
const DEFAULT_OG = DEFAULT_OG_IMAGE

const ORG_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'VorldX Adgorithm Lab',
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description: 'Next-generation content creation and AI automation agency helping brands grow with creative storytelling, intelligent automation and performance marketing.',
  email: 'adgorithminfo@gmail.com',
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'adgorithminfo@gmail.com',
    contactType: 'customer service',
    availableLanguage: 'English',
  },
}

const WEBSITE_SCHEMA = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'VorldX Adgorithm Lab',
  url: SITE_URL,
}

export { ORG_SCHEMA, WEBSITE_SCHEMA }

export default function SEO({ title, description, ogImage, path = '/', jsonLd, noindex = false }) {
  const fullTitle = title || 'VorldX Adgorithm Lab | AI Automation & Digital Solutions'
  const desc = description || 'Explore VorldX Adgorithm Lab for AI automation, content creation, branding, growth marketing, market research, and web & app design.'
  const canonical = `${SITE_URL}${path}`
  const og = ogImage || DEFAULT_OG

  const schemas = Array.isArray(jsonLd) ? jsonLd : jsonLd ? [jsonLd] : []

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {noindex && <meta name="robots" content="noindex, nofollow" />}
      {!noindex && <meta name="robots" content="index, follow" />}
      {!noindex && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="VorldX Adgorithm Lab" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:image" content={og} />
      {!noindex && <meta property="og:url" content={canonical} />}

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={desc} />
      <meta name="twitter:image" content={og} />

      {/* JSON-LD */}
      {schemas.map((schema, i) => (
        <script key={i} type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      ))}
    </Helmet>
  )
}
