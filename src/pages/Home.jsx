import { Link } from 'react-router-dom'
import PageSEO from '../components/PageSEO'
import { chapters } from '../chapters'

export default function Home() {
  const toc = chapters.filter((c) => c.path !== '/first-month')

  return (
    <article className="page">
      <PageSEO
        title="Financial Literacy for Medical Residents"
        description="A short, plain-English guide to money during medical training: loans, retirement accounts, investing, insurance, taxes, and more. Written by a resident."
        path="/"
      />
      <h1>Financial Literacy for Medical Residents</h1>
      <p className="subtitle">
        A short, plain-English guide to money during training. Each chapter is one
        focused topic you can read in a sitting.
      </p>

      <p>
        If you have five minutes right now, start with the{' '}
        <Link to="/first-month">first-month checklist</Link>.
      </p>

      <h2>Chapters</h2>
      <ol className="toc">
        {toc.map((c) => (
          <li key={c.path}>
            <Link to={c.path}>
              <span className="toc-title">{c.title}</span>
              <span className="toc-desc">{c.desc}</span>
            </Link>
          </li>
        ))}
      </ol>
    </article>
  )
}
