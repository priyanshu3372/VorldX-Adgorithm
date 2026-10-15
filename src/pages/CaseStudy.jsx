import { useParams, Link, Navigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import { PROJECTS } from '../data/projects'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

// Icon helper for approach steps
function StepIcon({ name }) {
  switch (name) {
    case 'search':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="8" /><path d="m21 21-4.3-4.3" />
        </svg>
      )
    case 'compass':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" /><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76" />
        </svg>
      )
    case 'palette':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" /><circle cx="17.5" cy="10.5" r=".5" fill="currentColor" /><circle cx="8.5" cy="7.5" r=".5" fill="currentColor" /><circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.563-2.512 5.563-5.563C22 6.5 17.5 2 12 2Z" />
        </svg>
      )
    case 'laptop':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="12" x="3" y="4" rx="2" /><line x1="2" x2="22" y1="20" y2="20" />
        </svg>
      )
    case 'sparkles':
    default:
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z" />
        </svg>
      )
  }
}

export default function CaseStudy() {
  const { slug } = useParams()
  const project = PROJECTS.find((p) => p.slug === slug)

  if (!project) {
    return <Navigate to="/work" replace />
  }

  // Next / Prev Projects
  const currentIndex = PROJECTS.findIndex((p) => p.slug === slug)
  const prevProject = PROJECTS[(currentIndex - 1 + PROJECTS.length) % PROJECTS.length]
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length]

  const caseStudyJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: `${project.title} — Case Study | Vorldx Adgorithm Lab`,
    description: project.shortDesc,
    image: `https://vorldx.com${project.heroImage || project.cover}`,
    url: `https://vorldx.com/work/${project.slug}`,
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
    >
      <SEO
        title={`${project.title} — Case Study | Vorldx Adgorithm Lab`}
        description={project.shortDesc}
        path={`/work/${project.slug}`}
        jsonLd={caseStudyJsonLd}
      />

      <div className="container">
        {/* Back to all projects */}
        <div className="cs-back-bar">
          <Link to="/work" className="cs-back-btn">
            <span className="cs-back-icon-wrap">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
            </span>
            <span className="cs-back-text">Back to all projects</span>
          </Link>
        </div>

        {/* Full-width Hero Image */}
        <section className="cs-hero">
          <div className="cs-hero-media">
            <img
              src={project.heroImage || project.cover}
              alt={project.title}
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
              <div>
                <div className="cs-meta-item-label">Industry</div>
                <div className="cs-meta-item-value">{project.meta.industry}</div>
              </div>
              <div>
                <div className="cs-meta-item-label">Location</div>
                <div className="cs-meta-item-value">{project.meta.location}</div>
              </div>
              <div>
                <div className="cs-meta-item-label">Project Duration</div>
                <div className="cs-meta-item-value">{project.meta.duration}</div>
              </div>
              <div>
                <div className="cs-meta-item-label">Services</div>
                <div className="cs-meta-item-value">{project.meta.services}</div>
              </div>
            </div>
          </div>
        </section>

        {/* 01 The Challenge */}
        {project.challenge && (
          <section className="cs-section">
            <div className="cs-challenge-grid">
              <div>
                <div className="cs-section-header">
                  <div className="cs-section-title-wrap">
                    <span className="cs-section-num">{project.challenge.number}</span>
                    <h2 className="cs-section-title">{project.challenge.title}</h2>
                  </div>
                </div>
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
        )}

        {/* 02 Our Approach */}
        {project.approach && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div className="cs-section-title-wrap">
                <span className="cs-section-num">{project.approach.number}</span>
                <h2 className="cs-section-title">{project.approach.title}</h2>
              </div>
              <p className="cs-section-desc">{project.approach.desc}</p>
            </div>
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
        )}

        {/* 03 Before vs After */}
        {project.beforeAfter && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div className="cs-section-title-wrap">
                <span className="cs-section-num">{project.beforeAfter.number}</span>
                <h2 className="cs-section-title">{project.beforeAfter.title}</h2>
              </div>
            </div>
            <div className="cs-ba-grid">
              <div className="cs-ba-card">
                <span className="cs-ba-tag before">{project.beforeAfter.before.tag}</span>
                <h3 className="cs-ba-name">{project.beforeAfter.before.name}</h3>
                <p className="cs-ba-desc">{project.beforeAfter.before.desc}</p>
              </div>
              <div className="cs-ba-arrow">→</div>
              <div className="cs-ba-card">
                <span className="cs-ba-tag after">{project.beforeAfter.after.tag}</span>
                <h3 className="cs-ba-name">{project.beforeAfter.after.name}</h3>
                {project.beforeAfter.after.subtitle && (
                  <div className="cs-ba-subtitle">{project.beforeAfter.after.subtitle}</div>
                )}
                <p className="cs-ba-desc">{project.beforeAfter.after.desc}</p>
              </div>
            </div>
            <div className="cs-ba-images-grid">
              <div className="cs-ba-img-panel">
                <span className="cs-ba-corner-tag before">Before</span>
                <img
                  src={project.beforeAfter.before.image}
                  alt="Before"
                  loading="lazy"
                  width={500}
                  height={360}
                />
              </div>
              <div className="cs-ba-img-panel">
                <span className="cs-ba-corner-tag after">After</span>
                <img
                  src={project.beforeAfter.after.image}
                  alt="After"
                  loading="lazy"
                  width={500}
                  height={360}
                />
              </div>
            </div>
          </section>
        )}

        {/* 04 Brand Identity */}
        {project.brandIdentity && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div>
                <div className="cs-section-title-wrap">
                  <span className="cs-section-num">{project.brandIdentity.number}</span>
                  <h2 className="cs-section-title">{project.brandIdentity.title}</h2>
                </div>
                <p className="cs-section-desc">{project.brandIdentity.desc}</p>
              </div>
              {project.brandIdentity.guidelinesUrl && (
                <a
                  href={project.brandIdentity.guidelinesUrl}
                  className="cs-header-btn"
                  onClick={(e) => project.brandIdentity.guidelinesUrl === '#' && e.preventDefault()}
                >
                  View Brand Guidelines →
                </a>
              )}
            </div>

            <div className="cs-brand-grid">
              <div className="cs-brand-logo-card">
                {/* Stylized woven geometry logo */}
                <svg width="64" height="64" viewBox="0 0 60 60" fill="none">
                  <path d="M30 10 L45 25 L30 40 L15 25 Z" stroke="#c88a4c" strokeWidth="2.5" />
                  <circle cx="30" cy="25" r="4" fill="#c88a4c" />
                  <path d="M10 30 L25 45 L10 60 L-5 45 Z" stroke="#c88a4c" strokeWidth="2.5" />
                  <path d="M50 30 L65 45 L50 60 L35 45 Z" stroke="#c88a4c" strokeWidth="2.5" />
                  <path d="M30 50 L45 65 L30 80 L15 65 Z" stroke="#c88a4c" strokeWidth="2.5" />
                </svg>
                <div className="cs-brand-logo-title">{project.brandIdentity.logoDisplay.title}</div>
                <div className="cs-brand-logo-tagline">{project.brandIdentity.logoDisplay.tagline}</div>
              </div>

              <div className="cs-brand-typo-card">
                {project.brandIdentity.typography.map((font) => (
                  <div key={font.name} className="cs-typo-row">
                    <div>
                      <div className="cs-meta-item-label">Typography</div>
                      <div className="cs-typo-name">{font.name}</div>
                    </div>
                    <div
                      className="cs-typo-sample"
                      style={{ fontFamily: font.name.includes('Playfair') ? 'serif' : 'sans-serif' }}
                    >
                      {font.sample}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="cs-meta-item-label" style={{ marginBottom: 12 }}>
              Color Palette
            </div>
            <div className="cs-palette-row">
              {project.brandIdentity.palette.map((p) => (
                <div
                  key={p.color}
                  className="cs-palette-swatch"
                  style={{ background: p.color }}
                  title={`${p.name} (${p.color})`}
                />
              ))}
            </div>

            {/* Pattern Image */}
            <div className="cs-pattern-box">
              <img
                src={project.brandIdentity.patternImage}
                alt="Brand Pattern"
                className="cs-pattern-img"
                loading="lazy"
                width={600}
                height={400}
              />
            </div>
          </section>
        )}

        {/* 05 Website Design */}
        {project.websiteDesign && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div>
                <div className="cs-section-title-wrap">
                  <span className="cs-section-num">{project.websiteDesign.number}</span>
                  <h2 className="cs-section-title">{project.websiteDesign.title}</h2>
                </div>
                <p className="cs-section-desc">{project.websiteDesign.desc}</p>
              </div>
              {project.websiteDesign.liveUrl && (
                <a
                  href={project.websiteDesign.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cs-header-btn"
                  onClick={(e) => project.websiteDesign.liveUrl === '#' && e.preventDefault()}
                >
                  View Live Website →
                </a>
              )}
            </div>

            <div className="cs-mockup-frame">
              <img
                src={project.websiteDesign.mockupImage}
                alt="Website Mockup"
                className="cs-mockup-img"
                loading="lazy"
                width={1000}
                height={600}
              />
            </div>
          </section>
        )}

        {/* 06 Creative Deliverables */}
        {project.creativeDeliverables && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div>
                <div className="cs-section-title-wrap">
                  <span className="cs-section-num">{project.creativeDeliverables.number}</span>
                  <h2 className="cs-section-title">{project.creativeDeliverables.title}</h2>
                </div>
                <p className="cs-section-desc">{project.creativeDeliverables.desc}</p>
              </div>
            </div>

            <div className="cs-deliverables-grid">
              {project.creativeDeliverables.tiles.map((tile, i) => (
                <div key={i} className="cs-deliverable-tile">
                  <img
                    src={tile.image}
                    alt={tile.alt}
                    className="cs-deliverable-img"
                    loading="lazy"
                    width={400}
                    height={400}
                  />
                  {tile.type === 'video' && (
                    <div className="cs-play-badge" aria-label="Play video">
                      ▶
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 07 The Outcome */}
        {project.outcome && (
          <section className="cs-section">
            <div className="cs-section-header">
              <div>
                <div className="cs-section-title-wrap">
                  <span className="cs-section-num">{project.outcome.number}</span>
                  <h2 className="cs-section-title">{project.outcome.title}</h2>
                </div>
                <p className="cs-section-desc">{project.outcome.desc}</p>
              </div>
            </div>

            <div className="cs-outcome-stats">
              {project.outcome.stats.map((stat, i) => (
                <div key={i} className="cs-stat-box">
                  <div className="cs-stat-value">{stat.value}</div>
                  <div className="cs-stat-label">{stat.label}</div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Next Project */}
        <section className="cs-next-section">
          <div className="cs-next-header">
            <h3 className="cs-next-label">Next Project</h3>
            <div className="cs-next-nav-btns">
              <Link to={`/work/${prevProject.slug}`} className="cs-next-nav-btn" aria-label="Previous Project">
                ←
              </Link>
              <Link to={`/work/${nextProject.slug}`} className="cs-next-nav-btn" aria-label="Next Project">
                →
              </Link>
            </div>
          </div>

          <div className="cs-next-grid">
            <Link to={`/work/${prevProject.slug}`} className="cs-next-card">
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

            <Link to={`/work/${nextProject.slug}`} className="cs-next-card">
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
    </motion.div>
  )
}
