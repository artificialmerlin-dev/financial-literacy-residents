import { Link } from 'react-router-dom'
import { prevNext } from '../chapters'

export default function Pager({ path }) {
  const { prev, next } = prevNext(path)
  if (!prev && !next) return null
  return (
    <nav className="pager" aria-label="Chapter navigation">
      {prev ? (
        <Link to={prev.path}>
          <span className="pager-label">Previous</span>
          {prev.title}
        </Link>
      ) : <span />}
      {next ? (
        <Link to={next.path} className="pager-next">
          <span className="pager-label">Next</span>
          {next.title}
        </Link>
      ) : null}
    </nav>
  )
}
