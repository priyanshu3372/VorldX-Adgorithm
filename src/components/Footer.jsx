import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Footer() {
  const [email, setEmail] = useState('')
  const year = new Date().getFullYear()

  const subscribe = (e) => {
    e.preventDefault()
    if (email.includes('@')) { alert('Thanks for subscribing, ' + email + '!'); setEmail('') }
    else alert('Please enter a valid email.')
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <Link to="/" className="brand footer-brand">
              <img className="logo" src="/logo-white.png" alt="VorldX Adgorithm Lab" width={180} height={90} loading="lazy" style={{ height: '90px', width: 'auto', maxWidth: 'none' }} />
            </Link>
            <p className="about">We combine creativity and AI to help brands grow faster and smarter in the digital world.</p>
            <div className="socials">
              <a href="https://www.facebook.com/profile.php?id=61590730171594" target="_blank" rel="noopener noreferrer" aria-label="Facebook">f</a>
              <a href="https://x.com/AdgorithLab" target="_blank" rel="noopener noreferrer" aria-label="Twitter">𝕏</a>
              <a href="https://www.instagram.com/vorldxadgorithm/?hl=en" target="_blank" rel="noopener noreferrer" aria-label="Instagram">◎</a>
              <a href="https://www.youtube.com/channel/UCaNks7AB4elGsrqWXicIz3w" target="_blank" rel="noopener noreferrer" aria-label="YouTube">▶</a>
            </div>
          </div>
          <div>
            <h5>Company</h5>
            <Link to="/about">About Us</Link>
            <Link to="/portfolio">Portfolio</Link>
            <Link to="/pricing">Pricing</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/blog">Blog</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h5>Services</h5>
            <Link to="/services">Content Creation</Link>
            <Link to="/services">AI Automation</Link>
            <Link to="/services">Branding</Link>
            <Link to="/services">Growth Marketing</Link>
            <Link to="/services">Market Research</Link>
            <Link to="/services">Web & App Design</Link>
          </div>
          <div className="news">
            <h5>Newsletter</h5>
            <p style={{ fontSize: '.9rem', color: '#9aa6be' }}>Subscribe for updates and insights.</p>
            <form className="row" onSubmit={subscribe}>
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">→</button>
            </form>
          </div>
        </div>
        <section className="footer-faq" aria-labelledby="footer-faq-title">
          <div className="footer-faq-heading">
            <h2 id="footer-faq-title">Frequently asked questions</h2>
            <p>Quick answers about planning a project with VorldX Adgorithm.</p>
          </div>
          <div className="footer-faq-list">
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
        </section>
        <div className="footer-bottom" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', width: '100%', flexWrap: 'wrap', gap: '16px' }}>
          <div> VorldX Adgorithm Lab is a Division of VorldX Industries Pvt.Ltd</div>
          <a href="https://vorldx.com" target="_blank" rel="noopener noreferrer" className="btn btn-outline" style={{ padding: '8px 20px', borderRadius: '9999px', fontSize: '0.9rem', color: '#a0aec0', borderColor: '#4a5568' }}>
            Visit Our Ecosystem
          </a>
        </div>
        <div style={{ textAlign: 'center', marginTop: '16px', fontSize: '0.75rem', color: '#7e89a3' }}>
          © 2026 by VorldX Industries Pvt. Ltd
        </div>
      </div>
    </footer>
  )
}
