import { useState } from 'react'
import Header from './components/Header'
import Home from './components/Home'
import Services from './components/Services'
import Contact from './components/Contact'
import Footer from './components/Footer'
import QuoteModal from './components/QuoteModal'
import './App.css'

function App() {
  const [quoteOpen, setQuoteOpen] = useState(false)

  return (
    <main>
      <Header onOpenQuote={() => setQuoteOpen(true)} />
      <Home onOpenQuote={() => setQuoteOpen(true)} />
      <Services />
      <Contact />
      <Footer />
      {quoteOpen && <QuoteModal onClose={() => setQuoteOpen(false)} />}
    </main>
  )
}

export default App
