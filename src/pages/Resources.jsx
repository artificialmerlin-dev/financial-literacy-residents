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
        The best physician-finance material is free.
      </p>

      <h2>Sites and podcasts</h2>
      <ul>
        <li>
          <a href="https://whitecoatinvestor.com" target="_blank" rel="noopener noreferrer">White Coat Investor</a>.
          The most widely read physician-finance site.
        </li>
        <li>
          <a href="https://bogleheads.org" target="_blank" rel="noopener noreferrer">Bogleheads</a>.
          The canonical reference on index-fund investing. Their wiki
          has a one-page overview of the three-fund portfolio.
        </li>
        <li>
          <a href="https://physicianonfire.com" target="_blank" rel="noopener noreferrer">Physician on FIRE</a>.
          A physician's take on financial independence, with a clear
          step-by-step guide to the Backdoor Roth.
        </li>
        <li>
          <a href="https://mrmoneymustache.com" target="_blank" rel="noopener noreferrer">Mr. Money Mustache</a>.
          Foundational personal-finance writing, not physician-specific.
          The post "The Shockingly Simple Math Behind Early Retirement"
          is the one most people know.
        </li>
        <li>
          <a href="https://choosefi.com" target="_blank" rel="noopener noreferrer">ChooseFI</a>.
          A long-running FI podcast. Episode 021 covers the pillars of
          financial independence.
        </li>
        <li>
          <a href="https://studentloanplanner.com" target="_blank" rel="noopener noreferrer">Student Loan Planner</a>.
          Flat-fee loan strategy consultations, plus a lot of free
          educational content on federal repayment, PSLF, and
          refinancing.
        </li>
      </ul>

      <h2>Books</h2>
      <ul>
        <li>
          <strong>The White Coat Investor</strong>, James M. Dahle, MD.
          The definitive personal-finance book for physicians.
        </li>
        <li>
          <strong>The Simple Path to Wealth</strong>, JL Collins. Why
          one total-stock-market fund is all most people need.
        </li>
        <li>
          <strong>The Psychology of Money</strong>, Morgan Housel.
          Short essays on the behavioral side of finance.
        </li>
        <li>
          <strong>I Will Teach You to Be Rich</strong>, Ramit Sethi. A
          practical system for automating your money: accounts, savings,
          investing, and spending.
        </li>
      </ul>

      <Pager path={c.path} />
    </article>
  )
}
