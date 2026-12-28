import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import FirstMonth from './pages/FirstMonth'
import Loans from './pages/Loans'
import Accounts from './pages/Accounts'
import IndexFunds from './pages/IndexFunds'
import Insurance from './pages/Insurance'
import Taxes from './pages/Taxes'
import Fees from './pages/Fees'
import AI from './pages/AI'
import Calculator from './pages/Calculator'
import CreditCards from './pages/CreditCards'
import Resources from './pages/Resources'
import NotFound from './pages/NotFound'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Nav />
      <main id="main-content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/first-month" element={<FirstMonth />} />
          <Route path="/loans" element={<Loans />} />
          <Route path="/accounts" element={<Accounts />} />
          <Route path="/investing" element={<IndexFunds />} />
          <Route path="/insurance" element={<Insurance />} />
          <Route path="/taxes" element={<Taxes />} />
          <Route path="/fees" element={<Fees />} />
          <Route path="/ai" element={<AI />} />
          <Route path="/calculator" element={<Calculator />} />
          <Route path="/credit-cards" element={<CreditCards />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
