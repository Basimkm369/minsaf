import { ArrowRight } from 'lucide-react'

type HomeProps = { onOpenQuote: () => void }

export default function Home({ onOpenQuote }: HomeProps) {
  return (
    <section className="hero" id="home">
      <div className="hero-copy">
        <p className="hero-kicker">Best solution for your next project</p>
        <h1><span>Making Business Easy</span><span>With Our Expert</span><em>CA Services</em></h1>
        <p className="hero-description">Our services are designed to simplify compliance and financial management, helping your business thrive with customized strategies and business-friendly support.</p>
        <div className="hero-contact-actions">
          <a className="hero-contact-primary" href="#contact">Contact Us <ArrowRight size={16} /></a>
          <button className="hero-contact-secondary" type="button" onClick={onOpenQuote}>Get a Quote</button>
        </div>
      </div>
    </section>
  )
}

