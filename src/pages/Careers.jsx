import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useModal } from '../context/ModalContext'
import SEO from '../components/SEO'

const page = {
  initial: { opacity: 0, y: 16 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  exit:    { opacity: 0, y: -10, transition: { duration: 0.2 } },
}

const PERKS = [
  { icon: '🌍', title: 'Remote First',    desc: 'Work from anywhere in the world — we care about results, not location.' },
  { icon: '📈', title: 'Growth Budget',   desc: '$1,000/year for courses, books and tools to keep you sharp.' },
  { icon: '🤖', title: 'AI Tools Access', desc: 'Full access to the best AI tools on the market, paid for by us.' },
  { icon: '⚡', title: 'Async Culture',   desc: 'No pointless meetings. You own your schedule and your outcomes.' },
]

export default function Careers() {
  const { openModal } = useModal()

  return (
    <motion.div variants={page} initial="initial" animate="animate" exit="exit">
      <SEO
        title="Careers & Opportunities | VorldX Adgorithm Lab"
        description="Explore career opportunities and agency culture at VorldX Adgorithm Lab. Join our remote team working in creative design, marketing, and AI automation."
        path="/careers"
      />
      <section className="page-head">
        <div className="container">
          <h1>Careers at VorldX Adgorithm Lab</h1>
          <p>Work with a distributed team passionate about creative design, AI technology, and measurable digital growth. Explore our culture, perks, and future opportunities.</p>
        </div>
      </section>

      {/* Perks — clickable */}
      <section className="section">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Perks</span>
            <h2>Why Build Your Career at VorldX?</h2>
            <p>Click a perk card to learn more.</p>
          </div>
          <div className="perks">
            {PERKS.map(({ icon, title, desc }, i) => (
              <motion.div
                key={title}
                className="perk clickable-card"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.09, duration: 0.5 }}
                whileHover={{ y: -8, boxShadow: '0 24px 56px rgba(99,102,241,.15)' }}
                onClick={() => openModal({
                  icon, title, description: desc,
                  color: '#6366f1', gradient: 'linear-gradient(135deg,#6366f1,#22d3ee)',
                })}
                role="button" tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && openModal({ icon, title, description: desc, color: '#6366f1', gradient: 'linear-gradient(135deg,#6366f1,#22d3ee)' })}
                style={{ cursor: 'pointer' }}
              >
                <div className="ic" style={{ fontSize: '1.8rem', width: 'auto', height: 'auto', background: 'none' }}>{icon}</div>
                <h3 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: 6 }}>{title}</h3>
                <p>{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          <div className="cta-strip">
            <h2>Future Opportunities</h2>
            <p>We're always on the lookout for exceptional talent. Send us your story and we'll reach out when something opens up.</p>
            <Link to="/contact" className="btn">Get In Touch</Link>
          </div>
        </div>
      </section>
    </motion.div>
  )
}
