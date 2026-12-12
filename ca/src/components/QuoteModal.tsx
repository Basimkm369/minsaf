import { Phone, X } from 'lucide-react'

type QuoteModalProps = { onClose: () => void }

export default function QuoteModal({ onClose }: QuoteModalProps) {
  return (
    <div className="quote-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose() }}>
      <section className="quote-modal" role="dialog" aria-modal="true" aria-labelledby="quote-title">
        <button className="quote-close" type="button" aria-label="Close quote form" onClick={onClose}><X size={25} strokeWidth={3} /></button>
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
    </div>
  )
}

