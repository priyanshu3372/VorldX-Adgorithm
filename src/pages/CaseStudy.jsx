import { useState, useEffect } from 'react'
import { useParams, Link, Navigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { PROJECTS } from '../data/projects'
import {
  getProjectTheme,
  resolveFontFamily,
  BrandMark,
} from '../components/CaseStudyVisuals'
import {
  ChallengeSection,
  ApproachSection,
  BeforeAfterSection,
  BrandIdentitySection,
  WebsiteShowcaseSection,
  ProjectGallerySection,
  OutcomeSection,
  ProductJourneySection,
  TechnologyStackSection,
  WovenWarpCollections,
  MedCafeOrderingModule,
  HealthcarePipelineModule,
  PrakashGrowthAndMenu,
  DrsDocProductPillars,
  AdgorithmEcosystemModule,
} from '../components/CaseStudySections'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)
  const [copiedHex, setCopiedHex] = useState(null)
  const [guidelinesOpen, setGuidelinesOpen] = useState(false)

  useEffect(() => {
    setGuidelinesOpen(false)
    setCopiedHex(null)
  }, [slug])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setGuidelinesOpen(false)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  if (!project) {
    return <Navigate to="/portfolio" replace />
  }

  const theme = getProjectTheme(project.slug)
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  const copyHex = (hex) => {
    navigator.clipboard?.writeText(hex).catch(() => {})
    setCopiedHex(hex)
    setTimeout(() => setCopiedHex((prev) => (prev === hex ? null : prev)), 1400)
  }

  const sharedProps = {
    project,
    theme,
    copiedHex,
    onCopyHex: copyHex,
    onOpenGuidelines: () => setGuidelinesOpen(true),
  }

  const renderProjectBody = () => {
    switch (project.layoutType) {
      case 'rug-passport':
        return (
          <>
            <ChallengeSection {...sharedProps} num="01" />
            <ApproachSection {...sharedProps} num="02" />
            <ProductJourneySection project={project} num="03" />
            <WebsiteShowcaseSection {...sharedProps} num="04" />
            <TechnologyStackSection project={project} num="05" />
            <OutcomeSection {...sharedProps} num="06" />
          </>
        )

      case 'digital-platform':
        return (
          <>
            <ChallengeSection {...sharedProps} num="01" />
            <ApproachSection {...sharedProps} num="02" />
            <ProductJourneySection project={project} num="03" />
            <WebsiteShowcaseSection {...sharedProps} num="04" />
            <TechnologyStackSection project={project} num="05" />
            <OutcomeSection {...sharedProps} num="06" />
            <ProjectGallerySection project={project} num="07" />
          </>
        )

      case 'luxury-brand':
        // WovenWarp: Challenge -> Heritage Before/After -> Tactile Brand System -> Collection Tabs -> Digital Showroom -> Collateral & Outcome
        return (
          <>
            <ChallengeSection {...sharedProps} num="01" />
            <BeforeAfterSection
              {...sharedProps}
              num="02"
              titleOverride="Heritage Transformation"
              descOverride="Repositioning a traditional regional carpet house into a contemporary luxury textile label."
            />
            <BrandIdentitySection {...sharedProps} num="03" />
            <WovenWarpCollections project={project} num="04" />
            <WebsiteShowcaseSection {...sharedProps} num="05" />
            <OutcomeSection {...sharedProps} num="07" />
          </>
        )

      case 'campus-app':
        // MedCafé: Impact summary -> Ordering & Menu -> Mobile App Showcase -> Canteen Before/After -> Wellness Identity
        return (
          <>
            <OutcomeSection {...sharedProps} compact />
            <MedCafeOrderingModule project={project} num="01" />
            <WebsiteShowcaseSection {...sharedProps} num="02" />
            <BeforeAfterSection
              {...sharedProps}
              num="03"
              titleOverride="Canteen to Modern Café"
              descOverride="Turning slow cafeteria queues into a branded, 4-minute mobile pickup ritual."
            />
            <BrandIdentitySection {...sharedProps} num="04" />
          </>
        )

      case 'edtech-3d':
        // Healthcare Education: Pedagogical Before/After -> Production Pipeline & Curriculum -> LMS Portal -> Clinical Identity -> Impact
        return (
          <>
            <BeforeAfterSection
              {...sharedProps}
              num="01"
              titleOverride="Pedagogical Shift"
              descOverride="Replacing flat 2D diagrams with interactive 4K anatomical simulations."
            />
            <HealthcarePipelineModule project={project} num="02" />
            <WebsiteShowcaseSection {...sharedProps} num="03" />
            <BrandIdentitySection {...sharedProps} num="04" />
            <OutcomeSection {...sharedProps} num="06" />
          </>
        )

      case 'heritage-dining':
        // Prakash Bhojnalay: Hyperlocal Discovery & QR Menu -> Heritage Before/After -> Saffron Brand Identity -> Digital Menu Showcase -> Culinary Shoots & Outcome
        return (
          <>
            <PrakashGrowthAndMenu project={project} num="01" />
            <BeforeAfterSection
              {...sharedProps}
              num="02"
              titleOverride="Legacy to Local #1"
              descOverride="Honoring four decades of Mirzapur hospitality while capturing modern traveler & map discovery."
            />
            <BrandIdentitySection {...sharedProps} num="03" />
            <WebsiteShowcaseSection {...sharedProps} num="04" />
            <OutcomeSection {...sharedProps} num="06" />
          </>
        )

      case 'healthtech-saas':
        // Dr's Doc: Clinical Bottleneck Challenge -> SaaS & AI Architecture Pillars -> Workflow Before/After -> Web App UI -> Clinical Trust System -> Screens & Outcome
        return (
          <>
            <ChallengeSection {...sharedProps} num="01" />
            <DrsDocProductPillars project={project} num="02" />
            <BeforeAfterSection
              {...sharedProps}
              num="03"
              titleOverride="Workflow Transformation"
              descOverride="Consolidating fragmented EHR tabs and messaging tools into a calm, AI-assisted workspace."
            />
            <WebsiteShowcaseSection {...sharedProps} num="04" />
            <BrandIdentitySection {...sharedProps} num="05" />
            <OutcomeSection {...sharedProps} num="07" />
          </>
        )

      case 'agency-ecosystem':
      default:
        // Adgorithm Internal Brand: 3 Converging Pillars -> Motion Web Showcase -> Spectrum Design System -> Concept to Ecosystem Before/After -> Impact
        return (
          <>
            <AdgorithmEcosystemModule project={project} num="01" />
            <WebsiteShowcaseSection {...sharedProps} num="02" />
            <BrandIdentitySection {...sharedProps} num="03" />
            <BeforeAfterSection
              {...sharedProps}
              num="04"
              titleOverride="Concept to Ecosystem"
              descOverride="Evolving early brand sketches into an interactive 3D creative-tech powerhouse."
            />
            <OutcomeSection {...sharedProps} num="06" />
          </>
        )
    }
  }

  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${project.title} — Case Study | Vorldx Adgorithm Lab`,
    description: project.shortDesc,
    image: `https://vorldxadgorithm.com${project.heroImage || project.cover}`,
    url: `https://vorldxadgorithm.com/portfolio/${project.slug}`,
    publisher: {
      '@type': 'Organization',
      name: 'Vorldx Adgorithm Lab',
    },
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="cs-page"
      style={{ '--proj-accent': theme.accent, '--proj-accent-soft': theme.accentSoft }}
    >
      <SEO
        title={`${project.title} — Case Study | Vorldx Adgorithm Lab`}
        description={project.shortDesc}
        path={`/portfolio/${project.slug}`}
        jsonLd={caseStudyJsonLd}
      />

      <div className="container">
        {/* Back to all projects */}
        <div className="cs-back-bar">
          <Link to="/portfolio" className="cs-back-btn">
            <span className="cs-back-icon-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </span>
            <span className="cs-back-text">Back to all projects</span>
          </Link>
        </div>

        {/* Editorial Hero Title + Full-width Showcase Image */}
        <section className="cs-hero">
          <div className="cs-hero-header">
            <h1 className="cs-hero-title">{project.title}</h1>
            <p className="cs-hero-tagline">{project.tagline}</p>
          </div>

          <div className={`cs-hero-media${project.slug === 'lm-carpets' ? ' cs-hero-media--lm-carpets' : ''}`}>
            <img
              src={project.heroImage || project.cover}
              alt={project.visualAlt || project.title}
              className="cs-hero-img"
              width={1200}
              height={600}
            />
          </div>
        </section>

        {/* Info Row */}
        <section className="cs-info-section">
          <div className="cs-info-grid">
            <div>
              <div className="cs-info-services-lead">{project.meta.servicesTop}</div>
              <p className="cs-info-overview">{project.meta.overview}</p>
            </div>
            <div className="cs-meta-grid">
              <div className="cs-meta-card">
                <div className="cs-meta-item-label">Industry</div>
                <div className="cs-meta-item-value">{project.meta.industry}</div>
              </div>
              {project.meta.location && <div className="cs-meta-card">
                <div className="cs-meta-item-label">Location</div>
                <div className="cs-meta-item-value">{project.meta.location}</div>
              </div>}
              {project.meta.duration && <div className="cs-meta-card">
                <div className="cs-meta-item-label">Project Duration</div>
                <div className="cs-meta-item-value">{project.meta.duration}</div>
              </div>}
              <div className="cs-meta-card">
                <div className="cs-meta-item-label">Services</div>
                <div className="cs-meta-item-value">{project.meta.services}</div>
              </div>
            </div>
          </div>
        </section>

        {/* Project-Specific Inside Structure */}
        {renderProjectBody()}

        {/* Next Project */}
        <section className="cs-next-section">
          <div className="cs-next-header">
            <h3 className="cs-next-label">Next Project</h3>
            <div className="cs-next-nav-btns">
              <Link to={`/portfolio/${prevProject.slug}`} className="cs-next-nav-btn" aria-label="Previous Project">
                ←
              </Link>
              <Link to={`/portfolio/${nextProject.slug}`} className="cs-next-nav-btn" aria-label="Next Project">
                →
              </Link>
            </div>
          </div>

          <div className="cs-next-grid">
            <Link to={`/portfolio/${prevProject.slug}`} className="cs-next-card">
              <div className="cs-next-card-media">
                <img
                  src={prevProject.cover}
                  alt={prevProject.title}
                  className="cs-next-card-img"
                  loading="lazy"
                  width={800}
                  height={500}
                />
              </div>
              <div className="cs-next-card-body">
                <h4 className="cs-next-card-title">{prevProject.title}</h4>
                <p className="cs-next-card-desc">{prevProject.shortDesc}</p>
              </div>
            </Link>

            <Link to={`/portfolio/${nextProject.slug}`} className="cs-next-card">
              <div className="cs-next-card-media">
                <img
                  src={nextProject.cover}
                  alt={nextProject.title}
                  className="cs-next-card-img"
                  loading="lazy"
                  width={800}
                  height={500}
                />
              </div>
              <div className="cs-next-card-body">
                <h4 className="cs-next-card-title">{nextProject.title}</h4>
                <p className="cs-next-card-desc">{nextProject.shortDesc}</p>
              </div>
            </Link>
          </div>
        </section>

        {/* Bottom CTA Banner */}
        <div className="work-cta-banner">
          <div className="work-cta-glow" />
          <div>
            <h2 className="work-cta-title">Have a project in mind?</h2>
            <p className="work-cta-desc">
              Let's discuss how we can bring your ideas to life.
            </p>
          </div>
          <Link to="/contact" className="work-cta-btn">
            Let's Talk →
          </Link>
        </div>
      </div>

      {/* Brand Guidelines Quick-View Modal */}
      <AnimatePresence>
        {guidelinesOpen && project.brandIdentity && (
          <motion.div
            className="cs-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setGuidelinesOpen(false)}
          >
            <motion.div
              className="cs-modal-card"
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 10 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="cs-modal-head">
                <div>
                  <span className="cs-modal-eyebrow">Brand Guidelines</span>
                  <h3>{project.brandIdentity.logoDisplay.title}</h3>
                </div>
                <button
                  type="button"
                  className="cs-modal-close"
                  onClick={() => setGuidelinesOpen(false)}
                  aria-label="Close guidelines"
                >
                  ✕
                </button>
              </div>

              <div className="cs-modal-body">
                <div className="cs-guide-lockup" style={{ background: theme.surfaceDarkBg }}>
                  <BrandMark slug={project.slug} color={theme.accent} size={48} />
                  <div className="cs-guide-title" style={{ fontFamily: theme.displayFont, color: theme.titleDarkColor }}>
                    {project.brandIdentity.logoDisplay.title}
                  </div>
                  <div className="cs-guide-sub" style={{ color: theme.taglineDarkColor }}>
                    {project.brandIdentity.logoDisplay.tagline}
                  </div>
                </div>

                <div className="cs-guide-section">
                  <h4>Color System</h4>
                  <div className="cs-guide-colors">
                    {project.brandIdentity.palette.map((c) => (
                      <div key={c.color} className="cs-guide-color-item">
                        <span className="cs-guide-dot" style={{ background: c.color }} />
                        <div>
                          <strong>{c.name}</strong>
                          <span>{c.color.toUpperCase()}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="cs-guide-section">
                  <h4>Typography Pairing</h4>
                  <div className="cs-guide-fonts">
                    {project.brandIdentity.typography.map((f, i) => (
                      <div key={f.name} className="cs-guide-font-box">
                        <small>{i === 0 ? 'Display' : 'Body'}</small>
                        <div style={{ fontFamily: resolveFontFamily(f.name) }}>{f.name}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </motion.div>
  )
}
