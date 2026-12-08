import React from 'react'

/**
 * Returns tailored color theme tokens for each project case study.
 */
export function getProjectTheme(slug) {
  switch (slug) {
    case 'rug-passport':
      return {
        accent: '#b79554',
        accentSoft: 'rgba(183, 149, 84, 0.14)',
        surfaceBg: '#f5f1e8',
        surfaceDarkBg: '#101c25',
        borderLight: '#e3dac8',
        borderDark: '#35414a',
        titleColor: '#17232d',
        titleDarkColor: '#f4efe4',
        taglineColor: '#887042',
        taglineDarkColor: '#d8c69e',
        displayFont: "'Georgia', 'Times New Roman', serif",
        beforePoints: [],
        afterPoints: [],
      }
    case 'shivshakti-healings':
      return {
        accent: '#d4af37',
        accentSoft: 'rgba(212, 175, 55, 0.14)',
        surfaceBg: 'linear-gradient(155deg, #0b1f17 0%, #102b20 55%, #091812 100%)',
        surfaceDarkBg: 'linear-gradient(155deg, #081711 0%, #112d22 100%)',
        borderLight: '#1f4736',
        borderDark: '#265340',
        titleColor: '#f5f0e6',
        titleDarkColor: '#f5f0e6',
        taglineColor: '#d4af37',
        taglineDarkColor: '#e7c86b',
        displayFont: "'Cormorant Garamond', Georgia, serif",
        isDarkLockup: true,
        beforePoints: [],
        afterPoints: [],
      }
    case 'wovenwarp':
      return {
        accent: '#c88a4c',
        accentSoft: 'rgba(200, 138, 76, 0.14)',
        surfaceBg: 'linear-gradient(145deg, #fbf7f2 0%, #f1e6d8 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #1b1109 0%, #2a1a10 100%)',
        borderLight: '#e6d5c3',
        borderDark: '#472c1a',
        titleColor: '#432818',
        titleDarkColor: '#f5e6d3',
        taglineColor: '#a04825',
        taglineDarkColor: '#dfb07c',
        displayFont: "'Playfair Display', Georgia, serif",
        beforePoints: [
          'Generic local shop name with zero global recall',
          'Outdated catalog sheets & fragmented inquiry flow',
          'No digital storefront to showcase bespoke weaves',
        ],
        afterPoints: [
          'Distinctive luxury identity built for global architects',
          'Editorial web storefront with tactile product storytelling',
          'Cohesive packaging, stationery & studio photography',
        ],
      }
    case 'medcafe':
      return {
        accent: '#10b981',
        accentSoft: 'rgba(16, 185, 129, 0.14)',
        surfaceBg: 'linear-gradient(145deg, #f2fbf7 0%, #dcfce7 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #062119 0%, #0b3326 100%)',
        borderLight: '#bbf7d0',
        borderDark: '#115e46',
        titleColor: '#064e3b',
        titleDarkColor: '#d1fae5',
        taglineColor: '#047857',
        taglineDarkColor: '#6ee7b7',
        displayFont: "'Plus Jakarta Sans', 'Inter', sans-serif",
        beforePoints: [
          'Unbranded hospital canteen with zero visual appeal',
          'Long physical queues during peak shift changes',
          'No nutritional clarity or mobile pre-ordering',
        ],
        afterPoints: [
          'Warm, health-first brand identity loved by clinicians',
          '2-tap mobile pickup ordering cutting wait times 3.8x',
          'Cohesive eco-packaging & digital menu architecture',
        ],
      }
    case 'healthcare-education':
      return {
        accent: '#0ea5e9',
        accentSoft: 'rgba(14, 165, 233, 0.14)',
        surfaceBg: 'linear-gradient(145deg, #f0f9ff 0%, #e0f2fe 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #08182b 0%, #0f2942 100%)',
        borderLight: '#bae6fd',
        borderDark: '#164e63',
        titleColor: '#0c4a6e',
        titleDarkColor: '#e0f2fe',
        taglineColor: '#0284c7',
        taglineDarkColor: '#38bdf8',
        displayFont: "'Inter', sans-serif",
        beforePoints: [
          'Dense static PDFs and flat 2D textbook diagrams',
          'Low engagement across long clinical study hours',
          'Fragmented assessment & certification tracking',
        ],
        afterPoints: [
          'Cinematic 3D surgical simulations in crisp 4K',
          'Interactive CME-accredited LMS with live milestones',
          '94% course completion across 45,000+ clinicians',
        ],
      }
    case 'prakash-bhojnalay':
      return {
        accent: '#d97706',
        accentSoft: 'rgba(217, 119, 6, 0.14)',
        surfaceBg: 'linear-gradient(145deg, #fffbeb 0%, #fef3c7 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #211106 0%, #361c0a 100%)',
        borderLight: '#fde68a',
        borderDark: '#78350f',
        titleColor: '#78350f',
        titleDarkColor: '#fef3c7',
        taglineColor: '#b45309',
        taglineDarkColor: '#fbbf24',
        displayFont: "'Rozha One', Georgia, serif",
        beforePoints: [
          '40-year local reputation invisible to highway travelers',
          'Unclaimed Google Business profile & zero food photos',
          'Paper-only menus with no digital ordering touchpoint',
        ],
        afterPoints: [
          '#1 local dining rank driving +65% dine-in footfall',
          'Heritage-inspired identity & editorial food photography',
          'Mobile-first QR menu with instant table reservations',
        ],
      }
    case 'drs-doc':
      return {
        accent: '#0284c7',
        accentSoft: 'rgba(2, 132, 199, 0.14)',
        surfaceBg: 'linear-gradient(145deg, #f8fafc 0%, #e0f2fe 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #0b1526 0%, #11223d 100%)',
        borderLight: '#cbd5e1',
        borderDark: '#1e3a5f',
        titleColor: '#0f172a',
        titleDarkColor: '#f1f5f9',
        taglineColor: '#0284c7',
        taglineDarkColor: '#38bdf8',
        displayFont: "'Plus Jakarta Sans', 'Inter', sans-serif",
        beforePoints: [
          'Clunky legacy EHR screens slowing consultations',
          'Scattered patient notes across messaging apps',
          'High administrative overhead per clinical visit',
        ],
        afterPoints: [
          'Calm, HIPAA-compliant workspace with 2-click booking',
          'AI-assisted clinical note summarization saving 42 min/day',
          'Unified design system built for speed & trust',
        ],
      }
    case 'adgorithm-internal-brand':
    default:
      return {
        accent: '#6366f1',
        accentSoft: 'rgba(99, 102, 241, 0.15)',
        surfaceBg: 'linear-gradient(145deg, #eef2ff 0%, #e0e7ff 100%)',
        surfaceDarkBg: 'linear-gradient(145deg, #080b18 0%, #111834 100%)',
        borderLight: '#c7d2fe',
        borderDark: '#312e81',
        titleColor: '#1e1b4b',
        titleDarkColor: '#eef2ff',
        taglineColor: '#4f46e5',
        taglineDarkColor: '#818cf8',
        displayFont: "'Outfit', 'Inter', sans-serif",
        beforePoints: [
          'Early conceptual sketches without a unified visual language',
          'Disconnected service decks and static agency templates',
          'No interactive showcase demonstrating AI + craft',
        ],
        afterPoints: [
          'Unmistakable neon-on-navy brand system & 3D mascot',
          'Motion-first React web platform with dark/light parity',
          'End-to-end marketing OS powering 50+ brand launches',
        ],
      }
  }
}

/**
 * Resolves font family CSS string from typography name in projects.js.
 */
export function resolveFontFamily(name) {
  if (name.includes('Cormorant')) return "'Cormorant Garamond', Georgia, serif"
  if (name.includes('Playfair')) return "'Playfair Display', Georgia, serif"
  if (name.includes('Rozha')) return "'Rozha One', Georgia, serif"
  if (name.includes('Outfit')) return "'Outfit', 'Inter', sans-serif"
  if (name.includes('Jakarta')) return "'Plus Jakarta Sans', 'Inter', sans-serif"
  if (name.includes('Manrope')) return "'Manrope', 'Inter', system-ui, sans-serif"
  return "'Inter', system-ui, sans-serif"
}

/**
 * Custom crisp SVG brand emblem tailored per project.
 */
export function BrandMark({ slug, color = '#6366f1', size = 56 }) {
  switch (slug) {
    case 'rug-passport':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M18 9h28v46H18z" stroke={color} strokeWidth="2.5" />
          <path d="M24 15h16v34H24z" stroke={color} strokeWidth="1.5" opacity=".72" />
          <path d="M18 20h-5m5 8h-5m5 8h-5m5 8h-5m38-24h5m-5 8h5m-5 8h5m-5 8h5" stroke={color} strokeWidth="2" strokeLinecap="square" />
          <path d="m32 24 7 8-7 8-7-8 7-8Z" stroke={color} strokeWidth="1.8" />
          <circle cx="32" cy="32" r="2" fill={color} />
        </svg>
      )
    case 'shivshakti-healings':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="2" />
          <circle cx="32" cy="32" r="18" stroke={color} strokeWidth="1.2" opacity=".6" strokeDasharray="3 3" />
          <path d="M35.5 21.5a11 11 0 1 0 9.5 16.4 9.2 9.2 0 1 1-9.5-16.4Z" stroke={color} strokeWidth="2.1" strokeLinejoin="round" />
          <circle cx="39" cy="27" r="1.8" fill={color} />
        </svg>
      )
    case 'wovenwarp':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 6 L46 20 L32 34 L18 20 Z" stroke={color} strokeWidth="2.4" />
          <path d="M18 20 L32 34 L18 48 L4 34 Z" stroke={color} strokeWidth="2.4" opacity="0.7" />
          <path d="M46 20 L60 34 L46 48 L32 34 Z" stroke={color} strokeWidth="2.4" opacity="0.7" />
          <path d="M32 34 L46 48 L32 62 L18 48 Z" stroke={color} strokeWidth="2.4" />
          <circle cx="32" cy="34" r="4" fill={color} />
        </svg>
      )
    case 'medcafe':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="8" y="8" width="48" height="48" rx="16" stroke={color} strokeWidth="2.5" />
          <path d="M32 18 V46 M18 32 H46" stroke={color} strokeWidth="4" strokeLinecap="round" />
          <path d="M42 18 C46 18 48 22 44 26 C40 30 36 28 36 24 C36 20 38 18 42 18 Z" fill={color} opacity="0.85" />
        </svg>
      )
    case 'healthcare-education':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="2.4" />
          <path d="M16 32 H24 L28 21 L34 43 L39 29 L43 32 H48" stroke={color} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <circle cx="32" cy="12" r="3" fill={color} />
        </svg>
      )
    case 'prakash-bhojnalay':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <circle cx="32" cy="32" r="24" stroke={color} strokeWidth="2.4" strokeDasharray="4 4" />
          <circle cx="32" cy="32" r="17" stroke={color} strokeWidth="2.2" />
          <path d="M32 19 C36 24 38 28 32 35 C26 28 28 24 32 19 Z" fill={color} />
          <path d="M22 40 H42" stroke={color} strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )
    case 'drs-doc':
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <rect x="10" y="14" width="44" height="36" rx="12" stroke={color} strokeWidth="2.5" />
          <path d="M24 26 V36 C24 40.4 27.6 44 32 44 C36.4 44 40 40.4 40 36 V26" stroke={color} strokeWidth="2.8" strokeLinecap="round" />
          <circle cx="40" cy="24" r="3.5" fill={color} />
          <circle cx="24" cy="24" r="3.5" fill={color} />
        </svg>
      )
    case 'adgorithm-internal-brand':
    default:
      return (
        <svg width={size} height={size} viewBox="0 0 64 64" fill="none" aria-hidden="true">
          <path d="M32 10 L54 52 H40 L32 36 L24 52 H10 L32 10 Z" stroke={color} strokeWidth="2.8" strokeLinejoin="round" />
          <polygon points="32,22 40,38 24,38" fill={color} opacity="0.85" />
        </svg>
      )
  }
}

/**
 * Renders the visual comparison inside "03 Before vs After".
 * Replaces crude placeholder SVGs with authentic Legacy vs Modern Showcase frames,
 * while preserving real raster photographs where available.
 */
export function BeforeAfterVisuals({ project }) {
  const theme = getProjectTheme(project.slug)
  const beforeImg = project.beforeAfter?.before?.image || ''
  const afterImg = project.beforeAfter?.after?.image || ''
  const isBeforeRaster = /\.(jpg|jpeg|png|webp)$/i.test(beforeImg)
  const isAfterRaster = /\.(jpg|jpeg|png|webp)$/i.test(afterImg)
  const showcasePhoto = isAfterRaster ? afterImg : (project.heroImage || project.cover)

  return (
    <div className="cs-ba-images-grid">
      {/* BEFORE PANEL */}
      <div className="cs-ba-img-panel cs-ba-panel-before">
        <span className="cs-ba-corner-tag before">Before</span>

        {isBeforeRaster ? (
          <div className="cs-ba-raster-wrap is-before">
            <div className="cs-browser-bar is-legacy">
              <span className="cs-dot" /><span className="cs-dot" /><span className="cs-dot" />
              <span className="cs-url-pill">legacy-system.local</span>
            </div>
            <img src={beforeImg} alt={`${project.title} Before`} loading="lazy" />
          </div>
        ) : (
          <div className="cs-legacy-mockup">
            <div className="cs-browser-bar is-legacy">
              <span className="cs-dot" /><span className="cs-dot" /><span className="cs-dot" />
              <span className="cs-url-pill">{project.beforeAfter.before.name.toLowerCase().replace(/[^a-z0-9]+/g, '')}.html</span>
            </div>
            <div className="cs-legacy-body">
              <div className="cs-legacy-header">
                <div className="cs-legacy-brand">{project.beforeAfter.before.name}</div>
                <div className="cs-legacy-nav">Home | Products | Price List | Contact</div>
              </div>
              <div className="cs-legacy-notice">
                <span>⚠ Outdated catalog & manual inquiry flow</span>
              </div>
              <div className="cs-legacy-rows">
                <div className="cs-legacy-row">
                  <div className="cs-legacy-thumb" />
                  <div className="cs-legacy-lines">
                    <span className="w-70" />
                    <span className="w-45" />
                  </div>
                  <div className="cs-legacy-btn-old">Call Now</div>
                </div>
                <div className="cs-legacy-row">
                  <div className="cs-legacy-thumb" />
                  <div className="cs-legacy-lines">
                    <span className="w-60" />
                    <span className="w-40" />
                  </div>
                  <div className="cs-legacy-btn-old">PDF Menu</div>
                </div>
                <div className="cs-legacy-row">
                  <div className="cs-legacy-thumb" />
                  <div className="cs-legacy-lines">
                    <span className="w-80" />
                    <span className="w-50" />
                  </div>
                  <div className="cs-legacy-btn-old">Email Us</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* AFTER PANEL */}
      <div className="cs-ba-img-panel cs-ba-panel-after" style={{ '--proj-accent': theme.accent }}>
        <span className="cs-ba-corner-tag after" style={{ background: theme.accent }}>After</span>

        <div className="cs-modern-mockup">
          <div className="cs-browser-bar is-modern">
            <span className="cs-dot red" /><span className="cs-dot yellow" /><span className="cs-dot green" />
            <span className="cs-url-pill is-secure">
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
              </svg>
              {project.websiteDesign?.liveUrl && project.websiteDesign.liveUrl !== '#'
                ? project.websiteDesign.liveUrl.replace(/^https?:\/\//, '')
                : 'Project preview'}
            </span>
          </div>

          <div className="cs-modern-viewport">
            <img
              src={showcasePhoto}
              alt={`${project.title} After`}
              className="cs-modern-bg-img"
              loading="lazy"
            />
            <div className="cs-modern-scrim" />
            <div className="cs-modern-overlay">
              <div className="cs-modern-topnav">
                <div className="cs-modern-brand-chip">
                  <BrandMark slug={project.slug} color={theme.accent} size={18} />
                  <span>{project.title}</span>
                </div>
                <span className="cs-modern-cta-mini" style={{ background: theme.accent }}>
                  Explore →
                </span>
              </div>
              <div className="cs-modern-hero-copy">
                <span className="cs-modern-eyebrow" style={{ color: theme.accent }}>
                  {project.tags.join(' • ')}
                </span>
                <h4 style={{ fontFamily: theme.displayFont }}>{project.tagline}</h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Renders the Brand Pattern / System Showcase (04 Brand Identity).
 * Uses real texture photography where available, or an elevated editorial system board.
 */
export function BrandPatternShowcase({ project }) {
  const theme = getProjectTheme(project.slug)
  const patternImg = project.brandIdentity?.patternImage || ''
  const isRaster = /\.(jpg|jpeg|png|webp)$/i.test(patternImg)
  const colors = project.brandIdentity?.palette || []
  const showcaseSrc = isRaster ? patternImg : (project.heroImage || project.cover)

  return (
    <div
      className="cs-pattern-system"
      style={{ '--proj-accent': theme.accent }}
    >
      <div className="cs-pattern-grid-bg" />
      <div className="cs-pattern-system-inner">
        <div className="cs-pattern-spec-left">
          <div className="cs-pattern-badge" style={{ color: theme.accent, borderColor: `${theme.accent}44`, background: theme.accentSoft }}>
            Visual Language & Motif
          </div>
          <h4 style={{ fontFamily: theme.displayFont }}>{project.brandIdentity.logoDisplay.title}</h4>
          <p>{project.brandIdentity.patternDesc || project.tagline}</p>
          <div className="cs-pattern-mini-chips">
            {colors.slice(0, 4).map((c) => (
              <span key={c.color} className="cs-pattern-chip">
                <i style={{ background: c.color }} />
                {c.name}
              </span>
            ))}
          </div>
        </div>

        <div className="cs-pattern-spec-right">
          <div className={`cs-pattern-photo-card${isRaster ? ' is-artwork' : ''}`}>
            <img src={showcaseSrc} alt={`${project.title} visual motif`} loading="lazy" />
            <div className="cs-pattern-mark-seal" style={{ borderColor: `${theme.accent}55` }}>
              <BrandMark slug={project.slug} color={theme.accent} size={30} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

/**
 * Renders each tile in "06 Creative Deliverables".
 * Uses real raster photography when present; renders distinct studio-grade mockups
 * for projects whose data only had placeholder SVGs.
 */
export function DeliverableTile({ tile, index, project, onSelect }) {
  const theme = getProjectTheme(project.slug)
  const isRaster = /\.(jpg|jpeg|png|webp)$/i.test(tile.image)
  const basePhoto = project.heroImage || project.cover
  const palette = project.brandIdentity?.palette || []
  const primary = palette[0]?.color || theme.accent
  const secondary = palette[1]?.color || '#1e293b'

  if (isRaster) {
    return (
      <button
        type="button"
        className="cs-deliverable-tile"
        onClick={() => onSelect({ ...tile, isRaster: true, src: tile.image })}
      >
        <img
          src={tile.image}
          alt={tile.alt}
          className="cs-deliverable-img"
          loading="lazy"
          width={400}
          height={400}
        />
        <div className="cs-deliverable-overlay">
          <span className="cs-deliverable-label">{tile.alt}</span>
        </div>
        {tile.type === 'video' && (
          <div className="cs-play-badge" aria-label="Play video">▶</div>
        )}
      </button>
    )
  }

  // Distinct studio mockups for SVG-only tiles (WovenWarp, MedCafé, Adgorithm)
  const variant = index % 4

  return (
    <button
      type="button"
      className={`cs-deliverable-tile cs-deliv-studio variant-${variant}`}
      style={{ '--proj-accent': theme.accent, '--proj-primary': primary, '--proj-secondary': secondary }}
      onClick={() => onSelect({ ...tile, isRaster: false, src: basePhoto })}
    >
      {variant === 0 && (
        <div className="cs-deliv-photo-card">
          <img src={project.challenge?.image || basePhoto} alt={tile.alt} loading="lazy" />
          <div className="cs-deliv-frame-badge">
            <BrandMark slug={project.slug} color="#ffffff" size={20} />
          </div>
        </div>
      )}

      {variant === 1 && (
        <div className="cs-deliv-stationery">
          <div className="cs-stationery-card back" style={{ background: primary }}>
            <BrandMark slug={project.slug} color="#ffffff" size={28} />
          </div>
          <div className="cs-stationery-card front">
            <div className="cs-st-top">
              <BrandMark slug={project.slug} color={theme.accent} size={22} />
              <span>BRAND CARD</span>
            </div>
            <div className="cs-st-name" style={{ fontFamily: theme.displayFont }}>
              {project.title}
            </div>
            <div className="cs-st-sub">{project.tagline}</div>
          </div>
        </div>
      )}

      {variant === 2 && (
        <div className="cs-deliv-packaging">
          <div className="cs-pkg-box" style={{ borderColor: `${theme.accent}44` }}>
            <div className="cs-pkg-ribbon" style={{ background: theme.accent }} />
            <BrandMark slug={project.slug} color={theme.accent} size={36} />
            <div className="cs-pkg-title" style={{ fontFamily: theme.displayFont }}>
              {project.brandIdentity.logoDisplay.title}
            </div>
            <div className="cs-pkg-tag">{project.brandIdentity.logoDisplay.tagline}</div>
          </div>
        </div>
      )}

      {variant === 3 && (
        <div className="cs-deliv-reel">
          <img src={basePhoto} alt={tile.alt} className="cs-deliv-reel-bg" loading="lazy" />
          <div className="cs-deliv-reel-scrim" />
          <div className="cs-deliv-reel-copy">
            <span className="cs-reel-pill" style={{ background: theme.accent }}>REEL • 0:45</span>
            <h5 style={{ fontFamily: theme.displayFont }}>{project.tagline}</h5>
          </div>
        </div>
      )}

      <div className="cs-deliverable-overlay">
        <span className="cs-deliverable-label">{tile.alt}</span>
      </div>
      {tile.type === 'video' && (
        <div className="cs-play-badge" aria-label="Play video">▶</div>
      )}
    </button>
  )
}
