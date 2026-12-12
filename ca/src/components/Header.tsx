import { useState } from 'react'
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react'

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

type HeaderProps = { onOpenQuote: () => void }

export default function Header({ onOpenQuote }: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <>
      <div className="demo-bar">
        <a className="portal-brand" href="#home" aria-label="CA Portal home"><span>CA</span><strong>portal<i>â–¦</i></strong><small>A New Edge to Your Profession</small></a>
        <button className="demo-cta" type="button" onClick={onOpenQuote}>Get a Quote Now for Demo</button>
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
    </>
  )
}

