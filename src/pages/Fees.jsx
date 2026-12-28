import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'How much does a 1% advisor fee cost over a career?',
    answer: 'On the assumptions used on this page ($40,000 per year for 35 years at a 7% gross return), a 1% fee shaves about $1.1 million off the ending balance.',
  },
  {
    question: 'What is a fee-only fiduciary?',
    answer: 'A fee-only fiduciary is paid directly by you (flat fee, hourly, or as a percentage of assets) and is legally required to act in your best interest. They do not take commissions from the products they recommend.',
  },
]

export default function Fees() {
  const c = chapterByPath('/fees')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        You almost certainly don't need an advisor as a resident. When you do,
        pay a flat fee, not a percentage of your assets.
      </p>

      <h2>The cost of a 1% fee</h2>
      <p>
        Consider a physician who invests $40,000 a year for 35 years at a 7%
        gross return. With no advisory fee, the portfolio ends at about
        $5.9 million. With a 1% fee each year — reducing the net return to
        6% — it ends at about $4.8 million. The difference is roughly{' '}
        <strong>$1.1 million</strong>, and it goes to the advisor.
      </p>
      <p>
        On a $5 million portfolio, a 1% assets-under-management fee is
        $50,000 per year. The index funds the advisor is probably recommending
        would cost you about <strong>$1,500 to $2,000 a year</strong> if you
        bought them yourself.
      </p>

      <h2>Fee-only vs fee-based</h2>
      <p>
        The language is designed to confuse. A <strong>fee-based</strong>{' '}
        advisor can still earn commissions on products they sell you. A{' '}
        <strong>fee-only</strong> advisor is paid only by you — no
        commissions, no revenue sharing with fund companies. A{' '}
        <strong>fiduciary</strong> is legally required to act in your best
        interest; most advisors are not fiduciaries.
      </p>

      <h2>If you want professional help</h2>
      <p>
        There are good reasons to hire someone later in your career — complex
        tax situations, estate planning, behavioral coaching during
        downturns. When you do, hire a fee-only fiduciary who charges a flat
        or hourly rate rather than a percentage of your assets. A few
        directories:
      </p>
      <ul>
        <li>
          <a href="https://napfa.org" target="_blank" rel="noopener noreferrer">NAPFA</a>{' '}
          — the National Association of Personal Financial Advisors.
        </li>
        <li>
          <a href="https://garrettplanningnetwork.com" target="_blank" rel="noopener noreferrer">Garrett Planning Network</a>{' '}
          — hourly, as-needed planners.
        </li>
        <li>
          <a href="https://xyplanningnetwork.com" target="_blank" rel="noopener noreferrer">XY Planning Network</a>{' '}
          — fee-only advisors who work with younger professionals.
        </li>
      </ul>
      <p>
        You almost certainly do not need a financial advisor during
        residency. A target-date fund or total-stock-market index fund
        handles everything you need to decide.
      </p>

      <p className="source">
        Fee-impact numbers assume annual compounding at the stated returns.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
