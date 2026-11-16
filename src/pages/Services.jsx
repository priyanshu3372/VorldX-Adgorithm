import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import { SERVICES_LIST } from '../data/cards'
import SEO from '../components/SEO'
import { SITE_URL } from '../config/site'
import why1Img from '../assets/why1.webp'
import why2Img from '../assets/why2.webp'
import why3Img from '../assets/why3.webp'
import why4Img from '../assets/why4.webp'

const page = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

const WHY = [
  { icon: why1Img, title: 'Fast Delivery',    desc: 'We move quickly without cutting corners — you see results sooner.', color: '#38bdf8' },
  { icon: why2Img, title: 'AI-Powered',       desc: 'Human creativity amplified by AI to work smarter and faster.', color: '#8b5cf6' },
  { icon: why3Img, title: 'Data-Driven',      desc: 'Every decision is backed by real numbers and measurable goals.', color: '#06b6d4' },
  { icon: why4Img, title: 'True Partnership', desc: 'We work as an extension of your team, fully invested in growth.', color: '#f59e0b' },
]

export default function Services() {
  const { openModal } = useModal()

  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Vorldx Services',
    description: 'Full range of AI-powered content, marketing and branding services.',
    itemListElement: SERVICES_LIST.map((svc, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: svc.title,
      description: svc.items?.[0] || '',
      url: `${SITE_URL}/services`,
    })),
  }

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <SEO
        title="Digital Solutions & Services | VorldX Adgorithm Lab"
        description="Adgorithm delivers digital solutions through strategic branding, intelligent automation, engaging content, market research, and performance-focused marketing."
        path="/services"
        jsonLd={servicesJsonLd}
      />
      <section className="page-head">
        <div className="container">
          <h1>Our Digital Services</h1>
          <p>Explore our services and discover how we help businesses grow.</p>
        </div>
      </section>

      {/* Clickable service cards */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">What We Offer</span>
            <h2>Pick a Service to <span className="gradient-text">Explore the Process</span></h2>
            <p>Every service follows a clear workflow, designed to meet your business needs and deliver practical results.</p>
          </div>
          <div className="cards service-cards">
            {SERVICES_LIST.map((svc, i) => (
              <motion.article
                key={svc.id}
                className="card clickable-card"
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -10, boxShadow: `0 28px 60px ${svc.color}28`, borderColor: svc.color + '55' }}
                onClick={() => openModal({ ...svc, mode: 'full' })}
                role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openModal(svc)}
                style={{ cursor: 'pointer' }}
              >
                {typeof svc.icon === 'string' && svc.icon.endsWith('.png') ? (
                  <div style={{ width: '80px', height: '80px', marginBottom: '16px', position: 'relative' }}>
                    <img src={svc.icon} alt={`${svc.title} icon`} className="theme-icon-light" width={80} height={80} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', aspectRatio: '1/1', imageRendering: 'auto', backfaceVisibility: 'hidden' }} />
                    <img src={svc.iconDark || svc.icon} alt={`${svc.title} icon`} className="theme-icon-dark" width={80} height={80} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', aspectRatio: '1/1', imageRendering: 'auto', backfaceVisibility: 'hidden' }} />
                  </div>
                ) : (
                  <div className="ic" style={{ background: svc.gradient }}>{svc.icon}</div>
                )}
                <h3>{svc.title}</h3>
                <ul>
                  {svc.items.slice(0, 4).map((item) => <li key={item}>{item}</li>)}
                </ul>
                <span className="card-click-hint" style={{ color: svc.color }}>
                  View detailed process →
                </span>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Why choose us */}
      <section className="section" style={{ background: 'var(--bg-light)' }}>
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Why Vorldx</span>
            <h2>Why Brands Choose Us</h2>
          </div>
          <div className="cards">
            {WHY.map(({ icon, title, desc, color }, i) => (
              <motion.article
                key={title}
                className="card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -8 }}
              >
                <div style={{ width: '48px', height: '48px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', filter: `drop-shadow(0 8px 16px ${color}35)`, marginBottom: '20px' }}>
                  <img src={icon} alt={title} width={48} height={48} loading="lazy" style={{ width: '100%', height: '100%', objectFit: 'contain', aspectRatio: '1/1', imageRendering: 'auto', backfaceVisibility: 'hidden' }} />
                </div>
                <h3>{title}</h3>
                <p style={{ color: 'var(--text-soft)', fontSize: '.9rem' }}>{desc}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-strip">
            <h2>Not sure which service you need?</h2>
            <p>Tell us about your goals — we'll recommend the right plan.</p>
            <Link to="/contact" className="btn">Get a Free Consultation</Link>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
