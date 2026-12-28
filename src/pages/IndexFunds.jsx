import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Should I pick individual stocks?',
    answer: 'Probably not. Over 20 years, roughly 93% of actively managed large-cap US funds underperform the S&P 500 (SPIVA year-end 2025). Individual investors fare worse than the funds they hold because of behavioral mistakes.',
  },
  {
    question: 'What should a resident actually buy?',
    answer: 'A single low-cost target-date retirement fund or a total US stock-market index fund. Pick one, contribute to it regularly, and ignore it.',
  },
  {
    question: 'What is the three-fund portfolio?',
    answer: 'A US total stock-market index fund, an international stock index fund, and a US total bond-market index fund. Together they hold roughly 15,000 securities for near-zero cost.',
  },
]

export default function IndexFunds() {
  const c = chapterByPath('/investing')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        You need to invest. The only question is how. The short answer is: a
        total stock-market or target-date fund, inside your tax-advantaged
        accounts, forever.
      </p>

      <h2>Takeaway</h2>
      <p>
        Pick one of these and set up automatic contributions: a target-date
        retirement fund, a total US stock-market index fund, or the
        three-fund portfolio (US stocks, international stocks, US bonds).
        Everything else on this page is why.
      </p>

      <h2>Why not pick stocks?</h2>
      <p>
        The data on active management is comprehensive and brutal. The{' '}
        <strong>SPIVA Scorecard</strong> (S&amp;P Dow Jones Indices)
        tracks every actively managed US fund and compares it to the
        appropriate index.
      </p>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Horizon</th>
              <th>Active large-cap funds beaten by the S&amp;P 500</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>1 year</td><td>~79%</td></tr>
            <tr><td>10 years</td><td>~86%</td></tr>
            <tr><td>15 years</td><td>~90%</td></tr>
            <tr><td>20 years</td><td>~93%</td></tr>
          </tbody>
        </table>
      </div>
      <p className="source">
        S&amp;P Dow Jones Indices, SPIVA U.S. Scorecard, year-end 2025.
      </p>

      <p>
        These are not cherry-picked numbers. SPIVA accounts for funds that
        closed or merged, which disproportionately happens to poor
        performers, so the real failure rate is at least this bad. If the
        professionals can't beat the index, you probably won't either,
        especially between call nights.
      </p>

      <h3>The behavior gap</h3>
      <p>
        Individual investors in good funds underperform those very funds
        because they buy after prices rise and sell after they fall.
        Research estimates this behavior gap costs the average investor
        1–3% a year over long periods — hundreds of thousands of dollars
        over a career. The problem isn't the fund. It's the investor.
      </p>

      <h3>Survivorship bias</h3>
      <p>
        You'll hear about the colleague who bought Tesla at $30. You won't
        hear about the dozens who picked losers or sold too early. The
        winners tell their stories; the losers stay quiet. This distorts
        how common stock-picking success actually is — the same way
        you'd never judge a drug from a case report.
      </p>

      <h2>The Buffett bet</h2>
      <p>
        In 2008 Warren Buffett bet $1 million that a simple S&amp;P 500
        index fund would beat a hand-picked portfolio of five funds-of-
        hedge-funds over ten years. The hedge-fund side was chosen by a
        professional asset manager.
      </p>
      <p>
        Over the full ten years the S&amp;P 500 index fund returned
        roughly <strong>8.5% a year</strong>. The five funds-of-funds
        returned between <strong>0.3% and 6.5% a year</strong>. After fees,
        the hedge-fund investors captured only a fraction of the market's
        gains.
      </p>
      <blockquote>
        <p>"Performance comes, performance goes. Fees never falter."</p>
        <cite>— Warren Buffett, Berkshire Hathaway 2017 annual letter</cite>
      </blockquote>

      <h2>What to buy</h2>
      <p>
        <strong>If you want zero decisions:</strong> buy one
        target-date retirement fund (e.g., Vanguard Target Retirement 2065
        at 0.08%) or one total US stock-market fund (e.g., Vanguard VTSAX
        at 0.04%, Fidelity FZROX at 0.00%, Schwab SWTSX at 0.03%). A
        target-date fund shifts automatically from stocks to bonds as you
        age. A total-stock-market fund is 100% stocks — more growth, more
        short-term volatility. Either is fine for a resident with 30+ years
        until retirement.
      </p>

      <h3>Three-fund portfolio</h3>
      <p>
        If you want a bit more control, the Bogleheads three-fund portfolio
        covers US stocks, international stocks, and US bonds with three
        index funds.
      </p>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Asset class</th>
              <th>Vanguard</th>
              <th>Fidelity</th>
              <th>Schwab</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>US total stock</td><td>VTSAX (0.04%)</td><td>FZROX (0.00%)</td><td>SWTSX (0.03%)</td></tr>
            <tr><td>International stock</td><td>VTIAX (0.11%)</td><td>FZILX (0.00%)</td><td>SWISX (0.06%)</td></tr>
            <tr><td>US total bond</td><td>VBTLX (0.05%)</td><td>FXNAX (0.025%)</td><td>SWAGX (0.04%)</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Expense ratios shown are annual costs. The gap between 0.00% and
        0.11% looks trivial; over 30 years on a $3M portfolio it compounds
        to tens of thousands of dollars.
      </p>

      <p className="source">
        Fund data from Vanguard, Fidelity, and Schwab as of late 2026. SPIVA
        data: S&amp;P Dow Jones Indices, year-end 2025 scorecard. Buffett
        bet results and quote: Berkshire Hathaway 2017 shareholder letter.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
