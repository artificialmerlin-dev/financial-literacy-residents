import { Link, useLocation } from 'react-router-dom'
import { chapters, NAV_CHAPTERS } from '../chapters'

export default function Nav() {
  const { pathname } = useLocation()
  if (pathname === '/') return null

  const navLinks = NAV_CHAPTERS.map((path) => chapters.find((c) => c.path === path))

  return (
    <nav className="site-nav" aria-label="Main navigation">
      <div className="site-nav-inner">
        <Link to="/" className="site-nav-title">
          Financial Literacy for Medical Residents
        </Link>
        {navLinks.map((c) => (
          <Link
            key={c.path}
            to={c.path}
            className="site-nav-link"
            aria-current={pathname === c.path ? 'page' : undefined}
          >
            {c.nav}
          </Link>
        ))}
      </div>
    </nav>
  )
}
