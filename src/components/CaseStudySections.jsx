import { useState } from 'react'
import {
  resolveFontFamily,
  BrandMark,
  BeforeAfterVisuals,
  BrandPatternShowcase,
} from './CaseStudyVisuals'

export function StepIcon({ name }) {
  switch (name) {
    case 'search':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
        </svg>
      )
    case 'compass':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      )
    case 'palette':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2Z" />
        </svg>
      )
    case 'laptop':
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="12" x="3" y="4" rx="2" /><line x1="2" x2="22" y1="20" y2="20" />
        </svg>
      )
    case 'sparkles':
    default:
      return (
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      )
  }
}

function SectionHeading({ num, title, desc, action }) {
  return (
    <div className="cs-section-header">
      <div>
        <div className="cs-section-title-wrap">
          {num && <span className="cs-section-num">{num}</span>}
          <h2 className="cs-section-title">{title}</h2>
        </div>
        {desc && <p className="cs-section-desc">{desc}</p>}
      </div>
      {action}
    </div>
  )
}

export function ChallengeSection({ project, num = '01' }) {
  if (!project.challenge) return null
  return (
    <section className="cs-section">
      <div className="cs-challenge-grid">
        <div>
          <SectionHeading num={num} title={project.challenge.title} />
          <p className="cs-challenge-text">{project.challenge.desc}</p>
        </div>
        <div className="cs-challenge-media">
          <img
            src={project.challenge.image}
            alt={project.challenge.title}
            className="cs-challenge-img"
            loading="lazy"
            width={600}
            height={400}
          />
        </div>
      </div>
    </section>
  )
}

export function ApproachSection({ project, num = '02' }) {
  if (!project.approach) return null
  return (
    <section className="cs-section">
      <SectionHeading num={num} title={project.approach.title} desc={project.approach.desc} />
      <div className="cs-approach-steps">
        {project.approach.steps.map((step, idx) => (
          <div key={idx} className="cs-approach-card">
            <div className="cs-approach-icon">
              <StepIcon name={step.icon} />
            </div>
            <div className="cs-approach-title">{step.title}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

export function BeforeAfterSection({ project, theme, num = '03', titleOverride, descOverride }) {
  if (!project.beforeAfter) return null
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title={titleOverride || project.beforeAfter.title}
        desc={descOverride || 'Transforming the legacy customer touchpoint into a modern, cohesive brand and digital product.'}
      />

      <div className="cs-ba-grid">
        <div className="cs-ba-card is-before">
          <div className="cs-ba-card-head">
            <span className="cs-ba-tag before">{project.beforeAfter.before.tag}</span>
            <span className="cs-ba-status-label">Legacy State</span>
          </div>
          <h3 className="cs-ba-name">{project.beforeAfter.before.name}</h3>
          <p className="cs-ba-desc">{project.beforeAfter.before.desc}</p>
          <ul className="cs-ba-points is-before">
            {theme.beforePoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>

        <div className="cs-ba-arrow" aria-hidden="true">→</div>

        <div className="cs-ba-card is-after">
          <div className="cs-ba-card-head">
            <span className="cs-ba-tag after">{project.beforeAfter.after.tag}</span>
            <span className="cs-ba-status-label is-after">Reimagined Experience</span>
          </div>
          <h3 className="cs-ba-name">{project.beforeAfter.after.name}</h3>
          {project.beforeAfter.after.subtitle && (
            <div className="cs-ba-subtitle">{project.beforeAfter.after.subtitle}</div>
          )}
          <p className="cs-ba-desc">{project.beforeAfter.after.desc}</p>
          <ul className="cs-ba-points is-after">
            {theme.afterPoints.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </div>
      </div>

      <BeforeAfterVisuals project={project} />
    </section>
  )
}

export function BrandIdentitySection({ project, theme, num = '04', copiedHex, onCopyHex, onOpenGuidelines }) {
  if (!project.brandIdentity) return null
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title={project.brandIdentity.title}
        desc={project.brandIdentity.desc}
        action={
          project.brandIdentity.guidelinesUrl && (
            <button type="button" className="cs-header-btn" onClick={onOpenGuidelines}>
              View Brand Guidelines →
            </button>
          )
        }
      />

      <div className="cs-brand-grid">
        <div
          className={`cs-brand-logo-card${theme.isDarkLockup ? ' is-dark-specimen' : ''}`}
          style={{
            '--brand-bg-light': theme.surfaceBg,
            '--brand-bg-dark': theme.surfaceDarkBg,
            '--brand-border-light': theme.borderLight,
            '--brand-border-dark': theme.borderDark,
            '--brand-title-light': theme.titleColor,
            '--brand-title-dark': theme.titleDarkColor,
            '--brand-tagline-light': theme.taglineColor,
            '--brand-tagline-dark': theme.taglineDarkColor,
          }}
        >
          <div className="cs-brand-specimen-bar">
            <span>Primary Lockup</span>
            <span>{project.meta?.industry?.split('/')[0]?.trim() || 'Brand System'}</span>
          </div>
          <div className="cs-brand-specimen-body">
            <div className="cs-brand-mark-aura" style={{ background: theme.accentSoft }}>
              <BrandMark slug={project.slug} color={theme.accent} size={52} />
            </div>
            <div className="cs-brand-logo-title" style={{ fontFamily: theme.displayFont }}>
              {project.brandIdentity.logoDisplay.title}
            </div>
            <div className="cs-brand-logo-tagline">{project.brandIdentity.logoDisplay.tagline}</div>
          </div>
        </div>

        <div className="cs-brand-typo-card">
          {project.brandIdentity.typography.map((font, idx) => (
            <div key={font.name} className="cs-typo-row">
              <div className="cs-typo-meta">
                <div className="cs-meta-item-label">
                  {idx === 0 ? 'Primary Display' : 'Secondary Body'}
                </div>
                <div className="cs-typo-name" style={{ fontFamily: resolveFontFamily(font.name) }}>
                  {font.name}
                </div>
                <div className="cs-typo-alphabet" style={{ fontFamily: resolveFontFamily(font.name) }}>
                  Aa Bb Cc Dd Ee • 0123456789
                </div>
              </div>
              <div className="cs-typo-sample" style={{ fontFamily: resolveFontFamily(font.name) }}>
                {font.sample}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="cs-palette-header">
        <span className="cs-meta-item-label">Color System</span>
        <span className="cs-palette-hint">Click any token to copy</span>
      </div>
      <div className="cs-palette-row">
        {project.brandIdentity.palette.map((p, idx) => (
          <button
            type="button"
            key={p.color}
            className="cs-palette-card"
            onClick={() => onCopyHex(p.color)}
            title={`Copy ${p.color}`}
          >
            <div className="cs-palette-swatch" style={{ background: p.color }}>
              <span className="cs-palette-index">0{idx + 1}</span>
            </div>
            <div className="cs-palette-meta">
              <span className="cs-palette-name">{p.name}</span>
              <span className="cs-palette-hex">
                {copiedHex === p.color ? 'Copied ✓' : p.color.toUpperCase()}
              </span>
            </div>
          </button>
        ))}
      </div>

      <BrandPatternShowcase project={project} />
    </section>
  )
}

export function WebsiteShowcaseSection({ project, num = '05', extraBelow = null }) {
  if (!project.websiteDesign) return null
  return (
    <section className="cs-section">
      <SectionHeading num={num} title={project.websiteDesign.title} desc={project.websiteDesign.desc} />

      <div className="cs-browser-showcase">
        <div className="cs-browser-showcase-bar">
          <div className="cs-browser-dots">
            <span className="cs-dot red" />
            <span className="cs-dot yellow" />
            <span className="cs-dot green" />
          </div>
          <div className="cs-browser-address">
            <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4">
              <rect x="3" y="11" width="18" height="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span>
              {project.websiteDesign.liveUrl && project.websiteDesign.liveUrl !== '#'
                ? project.websiteDesign.liveUrl
                : 'Project preview'}
            </span>
          </div>
          <div className="cs-browser-status">Responsive Web</div>
        </div>
        <div
          className="cs-mockup-frame"
          style={project.websiteDesign.mockupAspectRatio
            ? { aspectRatio: project.websiteDesign.mockupAspectRatio }
            : undefined}
        >
          <img
            src={project.websiteDesign.mockupImage}
            alt={project.websiteDesign.imageAlt || `${project.title} website project preview`}
            className="cs-mockup-img"
            loading="lazy"
            width={project.websiteDesign.mockupWidth || 1000}
            height={project.websiteDesign.mockupHeight || 600}
          />
        </div>
      </div>
      {project.websiteDesign.liveUrl && project.websiteDesign.liveUrl !== '#' && (
        <a className="cs-live-project-link" href={project.websiteDesign.liveUrl} target="_blank" rel="noreferrer">
          Visit the live project <span aria-hidden="true">↗</span>
        </a>
      )}
      {extraBelow}
    </section>
  )
}

export function ProjectGallerySection({ project, num = '07' }) {
  if (!project.gallery?.length) return null
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="Inside the LM Carpets experience"
        desc="Explore the collections, craft process, and heritage sections from the project."
      />
      <div className="cs-project-gallery">
        {project.gallery.map((image) => (
          <figure className="cs-project-gallery-item" key={image.image}>
            <img src={image.image} alt={image.alt} loading="lazy" />
            <figcaption>{image.title}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}

export function OutcomeSection({ project, num = '07', compact = false }) {
  if (!project.outcome) return null
  return (
    <section className={compact ? 'cs-section cs-section-compact' : 'cs-section'}>
      <SectionHeading num={num} title={project.outcome.title} desc={project.outcome.desc} />
    </section>
  )
}

export function ProductJourneySection({ project, num = '03' }) {
  if (!project.productJourney?.length) return null
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title={project.productJourneyMeta?.title || 'From woven object to living record'}
        desc={project.productJourneyMeta?.desc || 'A clear path connects each carpet to its provenance and the people responsible for its care and ownership.'}
      />
      <ol className="cs-product-journey">
        {project.productJourney.map((step) => (
          <li className="cs-product-journey-step" key={step.label}>
            <span>{step.label}</span>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function TechnologyStackSection({ project, num = '05' }) {
  const technologies = project.meta?.technologies || []
  if (!technologies.length) return null
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title={project.techStackMeta?.title || 'Technology behind the registry'}
        desc={project.techStackMeta?.desc || 'The verified production stack used to build and run the platform.'}
      />
      <ul className="cs-tech-stack" aria-label="Technology stack">
        {technologies.map((technology) => <li key={technology}>{technology}</li>)}
      </ul>
    </section>
  )
}

/* =========================================================
   BESPOKE PROJECT-SPECIFIC INTERACTIVE MODULES
   ========================================================= */

/** 1. WovenWarp: Interactive Collection Architecture */
export function WovenWarpCollections({ project, num = '04' }) {
  const [activeId, setActiveId] = useState(project.collectionsPreview[0]?.id)
  const active = project.collectionsPreview.find((c) => c.id === activeId) || project.collectionsPreview[0]

  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="Collection & Trade Architecture"
        desc="Interactive product categorization engineered for both residential collectors and international interior architects."
      />
      <div className="cs-custom-panel">
        <div className="cs-tab-bar">
          {project.collectionsPreview.map((col) => (
            <button
              type="button"
              key={col.id}
              className={`cs-tab-pill${col.id === active.id ? ' is-active' : ''}`}
              onClick={() => setActiveId(col.id)}
            >
              {col.name}
            </button>
          ))}
        </div>
        <div className="cs-collection-detail">
          <div className="cs-collection-meta">
            <span className="cs-collection-origin">{active.origin}</span>
            <h3>{active.name}</h3>
            <p>{active.desc}</p>
            <div className="cs-collection-spec">
              <span>Material Spec:</span> <strong>{active.material}</strong>
            </div>
          </div>
          <div className="cs-collection-visual">
            <img src={project.challenge?.image || project.heroImage} alt={active.name} loading="lazy" />
          </div>
        </div>
      </div>
    </section>
  )
}

/** 2. MedCafé: 3-Step Express Ordering Flow & Live Campus Menu */
export function MedCafeOrderingModule({ project, num = '01' }) {
  const [selectedItem, setSelectedItem] = useState(0)

  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="Zero-Queue Express Flow"
        desc="Designed around hospital shift changeovers so clinicians can pre-order nutritious fuel in under 35 seconds."
      />

      <div className="cs-flow-3col">
        {project.orderingFlow.map((step) => (
          <div key={step.step} className="cs-flow-card">
            <div className="cs-flow-card-top">
              <span className="cs-flow-step-pill">Step {step.step}</span>
              <span className="cs-flow-time">{step.time}</span>
            </div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>

      <div className="cs-menu-preview-box">
        <div className="cs-menu-preview-head">
          <div>
            <span className="cs-menu-eyebrow">Interactive Menu Spec</span>
            <h4>Live Campus Nutrition Board</h4>
          </div>
          <span className="cs-menu-status">Express Kitchen Active</span>
        </div>
        <div className="cs-menu-items">
          {project.sampleMenu.map((item, idx) => (
            <button
              type="button"
              key={item.name}
              className={`cs-menu-item${selectedItem === idx ? ' is-selected' : ''}`}
              onClick={() => setSelectedItem(idx)}
            >
              <div>
                <strong>{item.name}</strong>
                <span>{item.macros}</span>
              </div>
              <div className="cs-menu-item-right">
                <span className="cs-menu-prep">{item.prep}</span>
                <span className="cs-menu-price">{item.price}</span>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** 3. Healthcare Education: 4-Stage 3D Production Pipeline & Curriculum Explorer */
export function HealthcarePipelineModule({ project, num = '02' }) {
  const [activeMod, setActiveMod] = useState(0)

  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="4-Stage 3D Production Pipeline"
        desc="From surgical storyboarding to sub-millimeter anatomical rigging and CME-accredited LMS deployment."
      />

      <div className="cs-pipeline-grid">
        {project.productionPipeline.map((item) => (
          <div key={item.stage} className="cs-pipeline-card">
            <div className="cs-pipeline-stage">{item.stage}</div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </div>
        ))}
      </div>

      <div className="cs-curriculum-box">
        <div className="cs-curriculum-head">
          <span>Accredited 3D Modules</span>
          <strong>Click a module to inspect completion telemetry</strong>
        </div>
        <div className="cs-curriculum-list">
          {project.curriculumModules.map((mod, idx) => (
            <button
              type="button"
              key={mod.code}
              className={`cs-curriculum-row${activeMod === idx ? ' is-active' : ''}`}
              onClick={() => setActiveMod(idx)}
            >
              <div className="cs-curr-left">
                <span className="cs-curr-code">{mod.code}</span>
                <div>
                  <strong>{mod.title}</strong>
                  <small>{mod.duration}</small>
                </div>
              </div>
              <div className="cs-curr-rate">
                <span>{mod.completion}</span>
                <small>Completion</small>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** 4. Prakash Bhojnalay: Hyperlocal Discovery & QR Digital Menu */
export function PrakashGrowthAndMenu({ project, num = '01' }) {
  const [activeDish, setActiveDish] = useState(0)

  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="Hyperlocal Discovery & QR Menu"
        desc="Turning 40 years of Mirzapur word-of-mouth into #1 Google Maps visibility and frictionless table ordering."
      />

      <div className="cs-growth-3col">
        {project.localGrowthHighlights.map((item) => (
          <div key={item.label} className="cs-growth-card">
            <div className="cs-growth-metric">{item.metric}</div>
            <h3>{item.label}</h3>
            <p>{item.sub}</p>
          </div>
        ))}
      </div>

      <div className="cs-qr-menu-panel">
        <div className="cs-qr-menu-head">
          <div>
            <span className="cs-menu-eyebrow">Mobile QR Menu Preview</span>
            <h4>Prakash Heritage Menu — Since 1984</h4>
          </div>
          <span className="cs-qr-badge">Pure Veg • Instant Table Order</span>
        </div>
        <div className="cs-qr-items">
          {project.qrMenuItems.map((dish, idx) => (
            <button
              type="button"
              key={dish.name}
              className={`cs-qr-item${activeDish === idx ? ' is-active' : ''}`}
              onClick={() => setActiveDish(idx)}
            >
              <div className="cs-qr-item-top">
                <span className="cs-qr-cat">{dish.category}</span>
                <span className="cs-qr-tag">{dish.badge}</span>
              </div>
              <div className="cs-qr-item-mid">
                <strong>{dish.name}</strong>
                <span className="cs-qr-price">{dish.price}</span>
              </div>
              <p>{dish.note}</p>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

/** 5. Dr's Doc: SaaS Product Architecture Matrix */
export function DrsDocProductPillars({ project, num = '02' }) {
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="Core SaaS & AI Architecture"
        desc="Four purpose-built modules eliminating EHR friction and restoring direct physician-patient focus."
      />
      <div className="cs-pillars-2x2">
        {project.productPillars.map((pillar) => (
          <div key={pillar.title} className="cs-pillar-card">
            <span className="cs-pillar-tag">{pillar.tag}</span>
            <h3>{pillar.title}</h3>
            <p>{pillar.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

/** 6. Adgorithm Internal Brand: 3 Converging Ecosystem Pillars */
export function AdgorithmEcosystemModule({ project, num = '01' }) {
  return (
    <section className="cs-section">
      <SectionHeading
        num={num}
        title="The Converging Agency OS"
        desc="Built to unify senior creative direction, autonomous AI agents, and measurable performance marketing."
      />
      <div className="cs-eco-grid">
        {project.ecosystemPillars.map((p) => (
          <div key={p.title} className="cs-eco-card" style={{ '--eco-accent': p.accent }}>
            <span className="cs-eco-label">{p.label}</span>
            <h3>{p.title}</h3>
            <p>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
