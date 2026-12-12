import { Mail, MapPin, Phone } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        <div className="footer-column">
          <h2>Useful Links</h2>
          <a href="#home"><span className="footer-chevron">‹</span>Home</a>
          <a href="#home"><span className="footer-chevron">‹</span>About Us</a>
          <a href="#services"><span className="footer-chevron">‹</span>Our Team</a>
          <a href="#services"><span className="footer-chevron">‹</span>Gallery</a>
          <a href="#contact"><span className="footer-chevron">‹</span>Career</a>
        </div>
        <div className="footer-column footer-services">
          <h2>Our Services</h2>
          <div>
            <a href="#services"><span className="footer-chevron">‹</span>Audit and Assurance Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>Risk Advisory Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>Direct Taxation Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>GST Advisory Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>Corporate Tax Advisory Services</a>
          </div>
          <div>
            <a href="#services"><span className="footer-chevron">‹</span>Corporate Law & Related Matters</a>
            <a href="#services"><span className="footer-chevron">‹</span>Transaction Advisory Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>Business Process Outsourcing (BPO) Services</a>
            <a href="#services"><span className="footer-chevron">‹</span>Virtual CFO & Strategic Financial Advisory</a>
            <a href="#services"><span className="footer-chevron">‹</span>Business Valuation Services</a>
          </div>
        </div>
        <div className="footer-column footer-contact">
          <h2>Contact Us</h2>
          <a href="tel:xxxxxxxxxx"><Phone size={15} />xxxxxxxxxx</a>
          <a href="mailto:xxxx@gmail.com"><Mail size={15} />xxxxx@gmail.com</a>
          <p><MapPin size={16} />Calicut, India</p>
        </div>
      </div>
      <div className="footer-bottom"><p>© 2026 <strong>Chartered Accountants.</strong> All Rights Reserved</p></div>
    </footer>
  )
}
