import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import SEO from '../components/SEO'
import { SITE_URL } from '../config/site'
import { PROJECTS } from '../data/projects'

const CATEGORIES = [
  'All Projects',
  'AI & Automation',
  'Web Development',
  'Software Engineering',
  'Digital Transformation',
  'Product Development',
]

// These labels organize the projects already documented in the local project data.
// They do not assert technologies, performance metrics, or client outcomes.
const PROJECT_GROUPS = {
  'rug-passport': ['Software Engineering', 'Digital Transformation', 'Product Development'],
  'shivshakti-healings': ['Web Development', 'Software Engineering', 'Digital Transformation', 'Product Development'],
  'lm-carpets': ['Web Development', 'Digital Transformation', 'Product Development'],
  wovenwarp: ['Web Development', 'Digital Transformation'],
  'drs-doc': ['AI & Automation', 'Web Development', 'Software Engineering', 'Product Development'],
  'healthcare-education': ['Web Development', 'Product Development'],
  medcafe: ['Web Development', 'Software Engineering', 'Digital Transformation', 'Product Development'],
  'prakash-bhojnalay': ['Web Development', 'Digital Transformation'],
  'adgorithm-internal-brand': ['AI & Automation', 'Web Development', 'Digital Transformation'],
}

const FEATURED_SLUGS = ['rug-passport', 'wovenwarp', 'lm-carpets', 'drs-doc', 'shivshakti-healings']
const featuredProjects = FEATURED_SLUGS.map((slug) => PROJECTS.find((project) => project.slug === slug)).filter(Boolean)
const exploreProjects = PROJECTS.filter((project) => !FEATURED_SLUGS.includes(project.slug))

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function Eyebrow({ children, number }) {
  return <div className="vx-eyebrow"><span>{number}</span><span>{children}</span></div>
}

function Arrow({ diagonal = false }) {
  return <span aria-hidden="true" className="vx-arrow">{diagonal ? '↗' : '→'}</span>
}

function ProjectLink({ project, children = 'Explore case study', className = '' }) {
  return <Link className={`vx-project-link ${className}`} to={`/portfolio/${project.slug}`} aria-label={`Explore the ${project.title} case study`}>{children}<Arrow diagonal /></Link>
}

function FeaturedProject({ project, index, reducedMotion }) {
  const imageFirst = index % 2 !== 0
  const image = project.heroImage || project.cover
  const imageAlt = project.visualAlt || `${project.title} portfolio project cover`
  return (
    <motion.article
      className={`vx-featured-project vx-featured-project--${project.slug}${imageFirst ? ' vx-featured-project--image-first' : ''}`}
      variants={reveal}
      initial={reducedMotion ? false : 'hidden'}
      whileInView="visible"
      viewport={{ once: true, amount: 0.16 }}
    >
      <Link to={`/portfolio/${project.slug}`} className="vx-featured-visual" aria-label={`Explore the ${project.title} case study`}>
      <img src={image} alt={imageAlt} loading={index === 0 ? 'eager' : 'lazy'} />
      </Link>
      <div className="vx-featured-copy">
        <p className="vx-project-type">{project.meta?.industry || project.tags?.join(' · ')}</p>
        <h3>{project.title}</h3>
        <p className="vx-project-summary">{project.shortDesc}</p>
        <div className="vx-project-tags" aria-label="Project disciplines">
          {(project.tags || []).slice(0, 3).map((tag) => <span key={tag}>{tag}</span>)}
        </div>
        <div className="vx-project-actions">
          <ProjectLink project={project} />
          {project.websiteDesign?.liveUrl && project.websiteDesign.liveUrl !== '#' && (
            <a className="vx-project-link vx-project-link--external" href={project.websiteDesign.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit the ${project.title} website`}>
              Visit website <Arrow diagonal />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  )
}

function ProjectRow({ project, reducedMotion }) {
  const imageAlt = project.visualAlt || `${project.title} portfolio project cover`
  return (
    <motion.article className="vx-project-row" layout={!reducedMotion} initial={reducedMotion ? false : { opacity: 0 }} animate={reducedMotion ? undefined : { opacity: 1 }} exit={reducedMotion ? undefined : { opacity: 0 }}>
      <Link to={`/portfolio/${project.slug}`} className="vx-row-image" aria-label={`Explore the ${project.title} case study`}>
        <img src={project.cover} alt={imageAlt} loading="lazy" />
      </Link>
      <div className="vx-row-content">
        <div className="vx-row-meta"><span>{project.meta?.industry || project.tags?.[0]}</span><span>{project.tags?.[0]}</span></div>
        <h3><Link to={`/portfolio/${project.slug}`}>{project.title}</Link></h3>
        <p>{project.shortDesc}</p>
        <ProjectLink project={project}>View project</ProjectLink>
      </div>
    </motion.article>
  )
}

export default function Work() {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0])
  const reducedMotion = useReducedMotion()
  const visibleProjects = useMemo(() => exploreProjects.filter((project) => (
    activeCategory === 'All Projects' || (PROJECT_GROUPS[project.slug] || []).includes(activeCategory)
  )), [activeCategory])

  const portfolioDescription = 'Explore VorldX Adgorithm’s portfolio of AI automation, web development, software engineering, and digital product projects across industries.'
  const workJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: 'Digital Project Portfolio | VorldX Adgorithm',
    description: portfolioDescription,
    url: `${SITE_URL}/portfolio`,
    mainEntity: {
      '@type': 'ItemList',
      numberOfItems: PROJECTS.length,
      itemListElement: PROJECTS.map((project, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        item: {
          '@type': 'CreativeWork',
          name: project.title,
          url: `${SITE_URL}/portfolio/${project.slug}`,
          description: project.shortDesc,
          image: `${SITE_URL}${project.cover}`,
        },
      })),
    },
  }

  return (
    <main className="work-page">
      <SEO
        title="Digital Project Portfolio | VorldX Adgorithm"
        description={portfolioDescription}
        path="/portfolio"
        jsonLd={workJsonLd}
      />

      <section className="vx-hero" aria-labelledby="work-title">
        <div className="vx-shell">
          <motion.div className="vx-hero-content" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <Eyebrow number="01">AI, software & web development portfolio</Eyebrow>
            <h1 id="work-title">Digital projects built<br /><span>for business growth.</span></h1>
            <div className="vx-hero-bottom">
              <p>Explore selected AI automation, web development, software engineering, and digital product projects. Each case study explains the challenge, approach, and solution.</p>
              <div className="vx-hero-actions">
                <a className="vx-button vx-button--dark" href="#featured-work">Explore our portfolio <Arrow /></a>
                <Link className="vx-text-link" to="/contact">Start a project <Arrow diagonal /></Link>
              </div>
            </div>
          </motion.div>
          <div className="vx-hero-index" aria-hidden="true"><span>Independent thinking.</span><span>Technology with intent.</span></div>
        </div>
      </section>

      <section className="vx-featured vx-section" id="featured-work" aria-labelledby="featured-title">
        <div className="vx-shell">
          <div className="vx-section-heading">
            <div><Eyebrow number="02">Selected projects</Eyebrow><h2 id="featured-title">Selected AI, software & web projects.</h2></div>
            <p>See how product design, software engineering, and automation address real needs across different industries.</p>
          </div>
          <div className="vx-featured-list">
            {featuredProjects.map((project, index) => <FeaturedProject key={project.slug} project={project} index={index} reducedMotion={reducedMotion} />)}
          </div>
        </div>
      </section>

      <section className="vx-explore vx-section" id="project-exploration" aria-labelledby="explore-title">
        <div className="vx-shell">
          <div className="vx-section-heading vx-section-heading--explore">
            <div><Eyebrow number="03">Project archive</Eyebrow><h2 id="explore-title">Explore projects by capability.</h2></div>
            <span className="vx-result-count" aria-live="polite">{String(visibleProjects.length).padStart(2, '0')} projects</span>
          </div>
          <div className="vx-filters" role="group" aria-label="Filter projects by capability">
            {CATEGORIES.map((category) => <button key={category} type="button" className={activeCategory === category ? 'is-active' : ''} aria-pressed={activeCategory === category} onClick={() => setActiveCategory(category)}>{category}</button>)}
          </div>
          <motion.div className="vx-project-list" layout aria-live="polite">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((project) => <ProjectRow key={project.slug} project={project} reducedMotion={reducedMotion} />)}
            </AnimatePresence>
            {!visibleProjects.length && <p className="vx-empty-state">More projects in this area are being prepared for the portfolio.</p>}
          </motion.div>
        </div>
      </section>

      <section className="vx-capabilities vx-section" aria-labelledby="capabilities-title">
        <div className="vx-shell vx-capabilities-layout">
          <div className="vx-capabilities-intro"><Eyebrow number="04">Capabilities in practice</Eyebrow><h2 id="capabilities-title">From AI automation to digital products.</h2><p>Our case studies bring together product strategy, UI/UX design, web development, and software engineering around each business need.</p><Link className="vx-text-link" to="/services">Explore our capabilities <Arrow diagonal /></Link></div>
          <div className="vx-capabilities-list">
            {[
              ['01', 'AI & intelligent automation', 'drs-doc'],
              ['02', 'Custom software development', 'drs-doc'],
              ['03', 'Web & application engineering', 'wovenwarp'],
              ['04', 'Business process automation', 'drs-doc'],
              ['05', 'Digital product development', 'healthcare-education'],
              ['06', 'Technology consulting', 'prakash-bhojnalay'],
            ].map(([number, capability, slug]) => {
              const project = PROJECTS.find((item) => item.slug === slug)
              return <div className="vx-capability" key={number}><span>{number}</span><h3>{capability}</h3><Link to={`/portfolio/${slug}`} aria-label={`See ${project?.title || 'related'} project`}><Arrow diagonal /></Link></div>
            })}
          </div>
        </div>
      </section>

      <section className="vx-closing" aria-labelledby="closing-title">
        <div className="vx-shell vx-closing-inner"><Eyebrow number="05">The next chapter</Eyebrow><h2 id="closing-title">Have a challenge<br />worth solving?</h2><div className="vx-closing-bottom"><p>Let’s build technology that creates meaningful business impact.</p><div><Link to="/contact" className="vx-button vx-button--light">Discuss your project <Arrow diagonal /></Link><Link to="/services" className="vx-closing-secondary">Explore our capabilities <Arrow /></Link></div></div></div>
      </section>

      <section className="vx-faq" aria-labelledby="portfolio-faq-title">
        <div className="vx-shell">
          <div className="vx-faq-heading">
            <p className="vx-project-type">Project planning</p>
            <h2 id="portfolio-faq-title">Frequently asked questions</h2>
            <p>Quick answers about planning a project with VorldX Adgorithm.</p>
          </div>
          <div className="vx-faq-list">
            <details>
              <summary>What services can you help with?</summary>
              <p>We offer branding, content creation, growth marketing, market research, web and app design, and AI automation. The right mix depends on your goals.</p>
            </details>
            <details>
              <summary>Can you work with our existing brand or website?</summary>
              <p>Yes. We can improve an existing brand, website, or marketing setup, or help build something new.</p>
            </details>
            <details>
              <summary>How much does a project cost?</summary>
              <p>Pricing depends on the scope, deliverables, and timeline. See our <Link to="/pricing">pricing packages</Link>, or tell us what you need so we can discuss a suitable scope.</p>
            </details>
            <details>
              <summary>How long does a project usually take?</summary>
              <p>Timelines vary by project scope, feedback cycles, and dependencies. We can outline milestones after discussing your requirements.</p>
            </details>
            <details>
              <summary>Can you automate our existing workflows?</summary>
              <p>We can review your current tools and processes, then identify which steps are suitable for automation and what integrations are needed.</p>
            </details>
            <details>
              <summary>How do we get started?</summary>
              <p><Link to="/contact">Contact us</Link> with your goals and priorities. We’ll discuss the project scope and next steps.</p>
            </details>
          </div>
        </div>
      </section>
    </main>
  )
}
