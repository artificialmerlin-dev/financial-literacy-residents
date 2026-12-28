import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

export default function Resources() {
  const c = chapterByPath('/resources')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        The best physician finance material is free. Pick one or two from each
        list and ignore the rest until you have questions they don't answer.
      </p>

      <h2>Sites and podcasts</h2>
      <ul>
        <li>
          <a href="https://whitecoatinvestor.com" target="_blank" rel="noopener noreferrer">White Coat Investor</a>{' '}
          — the most widely read physician-finance site. Start with the free
          12-week email boot camp; it covers everything on this site and more.
        </li>
        <li>
          <a href="https://bogleheads.org" target="_blank" rel="noopener noreferrer">Bogleheads</a>{' '}
          — the canonical reference on index-fund investing. Their wiki page
          on the three-fund portfolio is a good one-page start.
        </li>
        <li>
          <a href="https://physicianonfire.com" target="_blank" rel="noopener noreferrer">Physician on FIRE</a>{' '}
          — a physician's perspective on financial independence, with a clear
          step-by-step guide to the Backdoor Roth.
        </li>
        <li>
          <a href="https://mrmoneymustache.com" target="_blank" rel="noopener noreferrer">Mr. Money Mustache</a>{' '}
          — not physician-specific but foundational. Start with "The
          Shockingly Simple Math Behind Early Retirement."
        </li>
        <li>
          <a href="https://choosefi.com" target="_blank" rel="noopener noreferrer">ChooseFI</a>{' '}
          — a long-running FI podcast. Episode 021 covers the pillars of
          financial independence and is a reasonable starting point.
        </li>
        <li>
          <a href="https://studentloanplanner.com" target="_blank" rel="noopener noreferrer">Student Loan Planner</a>{' '}
          — flat-fee loan strategy consultations and a lot of free
          educational content on federal repayment, PSLF, and refinancing.
        </li>
      </ul>

      <h2>Books</h2>
      <ul>
        <li>
          <strong>The White Coat Investor</strong>, James M. Dahle, MD. The
          definitive personal-finance book for physicians.
        </li>
        <li>
          <strong>The Simple Path to Wealth</strong>, JL Collins. Why one
          total-stock-market fund is all most people need.
        </li>
        <li>
          <strong>The Psychology of Money</strong>, Morgan Housel. Short
          essays on the behavioral side of finance.
        </li>
        <li>
          <strong>I Will Teach You to Be Rich</strong>, Ramit Sethi. A
          practical system for automating your money — accounts, savings,
          investing, and spending.
        </li>
      </ul>

      <Pager path={c.path} />
    </article>
  )
}
