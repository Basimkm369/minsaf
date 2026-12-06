import { useState } from 'react'
import { ArrowRight, BriefcaseBusiness, Building2, Calculator, ChevronDown, Clipboard, Globe2, Landmark, Phone, Scale, ShieldCheck, Wallet, Menu, X } from 'lucide-react'
import './App.css'

const links = [
  { label: 'About us', dropdown: true },
  { label: 'Services', dropdown: true },
  { label: 'GST', dropdown: true },
  { label: 'Knowledge base', dropdown: true },
  { label: 'Calculator', dropdown: true },
  { label: 'Blog' },
  { label: 'Careers' },
  { label: 'Contact us' },
] 

const partners = [
  { name: 'CA Arpit', role: 'Partner', position: '22% center' },
  { name: 'CA Mukesh', role: 'Partner', position: '52% center' },
  { name: 'CA Puja', role: 'Partner', position: '78% center' },
]

const services = [
  { title: 'Audit and Assurance Services', text: 'We offer comprehensive Audit and Assurance Services aimed at enhancing the credibility of financial information', icon: ShieldCheck },
  { title: 'Risk Advisory Services', text: 'Our Risk Advisory Services are designed to help organizations proactively identify, assess and manage risk.', icon: BriefcaseBusiness },
  { title: 'Direct Taxation Services', text: 'Our Direct Tax Advisory Services are designed to provide strategic guidance and compliance.', icon: Wallet },
  { title: 'GST Advisory Services', text: 'Our firm provides end-to-end support to ensure businesses remain compliant with evolving GST laws.', icon: Globe2 },
  { title: 'Corporate Tax Advisory Services', text: 'Our Corporate Tax Advisory Services are tailored to meet the evolving needs of businesses.', icon: Landmark },
  { title: 'Corporate Law & Related Matters', text: 'Our team offers comprehensive legal and compliance support under Indian corporate laws.', icon: Scale },
  { title: 'Transaction Advisory Services', text: 'We offer a comprehensive suite of Transaction Advisory Services to guide clients through important decisions.', icon: Calculator },
  { title: 'Business Process Outsourcing (BPO) Services', text: 'We offer scalable BPO solutions to help businesses streamline operations and reduce costs.', icon: Building2 },
  { title: 'Virtual CFO & Strategic Financial Advisory', text: 'Our Virtual CFO and Strategic Financial Advisory services provide high-level financial guidance.', icon: Clipboard },
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [quoteOpen, setQuoteOpen] = useState(false)

  return (
    <main>
      <div className="demo-bar">
        <a className="portal-brand" href="#home" aria-label="CA Portal home"><span>CA</span><strong>portal<i>▦</i></strong><small>A New Edge to Your Profession</small></a>
        <button className="demo-cta" type="button" onClick={() => setQuoteOpen(true)}>Get a Quote Now for Demo</button>
      </div>
      <header className="site-header">
        <a className="nav-brand" href="#home" aria-label="India Chartered home"><img src="/ca.png" alt="CA India" /></a>
        <button className="menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? 'navigation is-open' : 'navigation'} aria-label="Main navigation">
          <a className="nav-link active" href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          {links.map((link) => (
            <a className="nav-link" href={link.label === 'Contact us' ? '#contact' : '#services'} key={link.label} onClick={() => setMenuOpen(false)}>
              {link.label}{link.dropdown && <ChevronDown size={14} strokeWidth={1.8} />}
            </a>
          ))}
          <a className="mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>Get a consultation <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section className="hero" id="home">
        <div className="hero-copy">
          <p className="hero-kicker">Best solution for your next project</p>
          <h1><span>Making Business Easy</span><span>With Our Expert</span><em>CA Services</em></h1>
          <p className="hero-description">Our services are designed to simplify compliance and financial management, helping your business thrive with customized strategies and business-friendly support.</p>
          <div className="hero-contact-actions">
            <a className="hero-contact-primary" href="#contact">Contact Us <ArrowRight size={16} /></a>
            <button className="hero-contact-secondary" type="button" onClick={() => setQuoteOpen(true)}>Get a Quote</button>
          </div>
        </div>
        <div className="hero-image-wrap">
          <div className="hero-image" role="img" aria-label="Finance professional reviewing business documents" />
        </div>
      </section>

      <section className="services" id="services">
        <div className="service-grid">
          {services.map((service) => {
            const Icon = service.icon
            return <article className="service-card" key={service.title}>
              <div className="service-icon"><Icon size={32} strokeWidth={1.8} /></div>
              <div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p><a href="#contact">Read More <ArrowRight size={17} strokeWidth={3} /></a></div>
            </article>
          })}
        </div>
      </section>

      <section className="partners" aria-labelledby="partners-title">
        <div className="partners-heading"><h2 id="partners-title">OUR PARTNERS</h2><p>WE ARE HERE TO GET YOU COVERED</p></div>
        <div className="partners-grid">
          {partners.map((partner) => <article className="partner-card" key={partner.name}>
            <div className="partner-photo" role="img" aria-label={`${partner.name}, ${partner.role}`} style={{ backgroundPosition: partner.position }} />
            <h3>{partner.name}</h3><p>{partner.role}</p>
          </article>)}
        </div>
      </section>
      <section className="contact-section" id="contact">
        <div className="contact-form-wrap">
          <h2>Let’s Get In Touch</h2>
          <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
            <label>Your Name<input name="name" placeholder="Your Name" required /></label>
            <label>Your Email ID<input name="email" type="email" placeholder="Your Email ID" required /></label>
            <label>Your Number<input name="phone" type="tel" placeholder="Your Number" /></label>
            <label>Select Entity instead<select name="entity" defaultValue=""><option value="" disabled>Select Entity instead</option><option>Individual</option><option>Proprietorship</option><option>Partnership</option><option>Private Limited Company</option><option>Other</option></select></label>
            <label>Type Your Message<textarea name="message" placeholder="Type Your Message.." rows={4} /></label>
            <button type="submit">Send Message</button>
          </form>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-column"><h2>Useful Links</h2><a href="#home">‹　Home</a><a href="#home">‹　About Us</a><a href="#partners-title">‹　Our Team</a><a href="#services">‹　Gallery</a><a href="#contact">‹　Career</a></div>
          <div className="footer-column footer-services"><h2>Our Services</h2><div><a href="#services">‹　Audit and Assurance Services</a><a href="#services">‹　Risk Advisory Services</a><a href="#services">‹　Direct Taxation Services</a><a href="#services">‹　GST Advisory Services</a><a href="#services">‹　Corporate Tax Advisory Services</a></div><div><a href="#services">‹　Corporate Law & Related Matters</a><a href="#services">‹　Transaction Advisory Services</a><a href="#services">‹　Business Process Outsourcing (BPO) Services</a><a href="#services">‹　Virtual CFO & Strategic Financial Advisory</a><a href="#services">‹　Business Valuation Services</a></div></div>
          <div className="footer-column footer-contact"><h2>Contact Us</h2><a href="tel:01414072000">☎　0141-4072000</a><a href="mailto:caportal@sagipl.com">✉　caportal@sagipl.com</a><p>⌖　B-9, Second Floor, Mahalaxmi Nagar, Behind WTP South Block, Malviya Nagar, Jaipur - 302017 (Raj.)</p></div>
        </div>
        <div className="footer-bottom"><p>© 2025 <strong>Chartered Accountants.</strong> All Rights Reserved</p><span aria-label="Visitor count">00960</span></div>
      </footer>
      {quoteOpen && <div className="quote-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setQuoteOpen(false) }}>
        <section className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
          <button className="quote-close" type="button" aria-label="Close quote form" onClick={() => setQuoteOpen(false)}><X size={25} strokeWidth={3} /></button>
          <div className="quote-banner"><h2 id="quote-title">Our advisor is just a call away</h2><a href="tel:+917023472073"><Phone size={26} fill="currentColor" /> +91 7023472073</a></div>
          <div className="quote-body"><h3>Drop us a Query</h3><p>We will get in touch with you in the next 24 hours</p>
            <form onSubmit={(event) => event.preventDefault()}>
              <input aria-label="Name" name="quote-name" placeholder="Name" required />
              <input aria-label="Mobile Number" name="quote-phone" type="tel" placeholder="Mobile Number" required />
              <input aria-label="Email" name="quote-email" type="email" placeholder="Email" required />
              <textarea aria-label="Message" name="quote-message" placeholder="Type your message here" rows={3} />
              <button type="submit">SUBMIT QUERY</button>
            </form>
          </div>
        </section>
      </div>}
    </main>
  )
}

export default App
