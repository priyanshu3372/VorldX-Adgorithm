import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import SEO from '../components/SEO'
import { SITE_URL } from '../config/site'
import { PROJECTS, PROJECT_CATEGORIES } from '../data/projects'

const pageVariants = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.category.includes(activeCategory))

  const workJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Selected Projects & Case Studies — VorldX Adgorithm Lab',
    description: 'Explore our selected branding, digital design, AI solutions and content marketing case studies.',
    url: `${SITE_URL}/work`,
  }

  return (
    <motion.div
      variants={pageVariants}
      initial="initial"
      animate="animate"
      exit="exit"
      className="work-page"
    >
      <SEO
        title="Digital Projects & Case Studies | VorldX Adgorithm Lab"
        description="Explore Adgorithm's portfolio of branding, web design, content creation, marketing, and AI projects built to solve real business challenges."
        path="/work"
        jsonLd={workJsonLd}
      />

      <section className="work-hero-section">
        <div className="container">
          <div className="work-tag">
            <span>●</span> OUR WORK
          </div>

          <h1 className="work-main-heading">
            Ideas That Drive <span className="work-heading-highlight">Real Business Growth</span>
          </h1>

          <p className="work-subtext">
            Explore our portfolio of branding, web design, content creation, marketing, and AI solutions. Each project reflects our approach to solving business challenges through practical digital experiences.
          </p>

          {/* Filter pills */}
          <div className="work-filters-wrapper">
            {PROJECT_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`work-filter-pill${activeCategory === cat ? ' is-active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Selected Projects Bar */}
          <div className="work-meta-bar">
            <h2 className="work-meta-title">Selected Projects</h2>
            <div className="work-meta-count">
              08+<span className="work-meta-count-label">Projects</span>
            </div>
          </div>

          {/* Projects 2-Column Grid */}
          <motion.div layout className="work-grid">
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <motion.article
                  layout
                  key={project.slug}
                  className="work-grid-item"
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35 }}
                >
                  <Link to={`/work/${project.slug}`} className="work-card">
                    <div className="work-card-media">
                      <img
                        src={project.cover}
                        alt={project.title}
                        className="work-card-img"
                        loading="lazy"
                        width={800}
                        height={500}
                      />
                    </div>
                    <div className="work-card-body">
                      <h3 className="work-card-title">{project.title}</h3>
                      <div className="work-card-tags">
                        {project.tags.map((tag, idx) => (
                          <span key={tag} className="work-card-tag">
                            {idx > 0 && <span className="work-card-tag-dot">• </span>}
                            {tag}
                          </span>
                        ))}
                      </div>
                      <p className="work-card-desc">{project.shortDesc}</p>
                      <div className="work-card-link">
                        View Case Study →
                      </div>
                    </div>
                  </Link>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Bottom Dark CTA Banner */}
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
      </section>
    </motion.div>
  )
}
