import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Should I pick individual stocks?',
    answer: 'Probably not. Over 20 years, roughly 93% of actively managed large-cap US funds underperform the S&P 500 (SPIVA year-end 2025). Individual investors do worse than the funds they hold because of behavioral mistakes.',
  },
  {
    question: 'What should a resident actually buy?',
    answer: 'One low-cost target-date retirement fund, or a total US stock-market index fund, or a total world stock fund. Pick one, contribute to it regularly, ignore it.',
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
        You need to invest. The only real question is how. Short answer:
        a total stock-market, total world, or target-date fund, inside
        your tax-advantaged accounts, forever.
      </p>

      <h2>Takeaway</h2>
      <p>
        Pick one of these and set up automatic contributions: a
        target-date retirement fund, a total US stock-market index fund,
        a total world stock fund, or the three-fund portfolio. The rest
        of this page is why.
      </p>

      <h2>Why not pick stocks?</h2>
      <p>
        The data on active management is ugly. The SPIVA Scorecard (S&amp;P
        Dow Jones Indices) tracks every actively managed US fund and
        compares it to the right index.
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
        These aren't cherry-picked numbers. SPIVA accounts for funds that
        closed or merged, which happens to the worst performers, so the
        real failure rate is at least this bad. If the pros can't beat
        the index, you probably won't either. Especially between call
        nights.
      </p>

      <h3>The behavior gap</h3>
      <p>
        Investors in good funds still underperform those funds, because
        they buy after prices rise and sell after they fall. Research
        pegs this behavior gap at 1 to 3% a year over long periods.
        Hundreds of thousands of dollars over a career. The problem isn't
        the fund. It's the investor.
      </p>

      <h3>Survivorship bias</h3>
      <p>
        You'll hear about the colleague who bought Tesla at $30. You
        won't hear about the dozens who picked losers or sold too early.
        Winners talk, losers stay quiet. You wouldn't judge a drug from a
        single case report. Don't judge an investment strategy from the
        case reports either.
      </p>

      <h2>The Buffett bet</h2>
      <p>
        In 2008 Warren Buffett bet $1 million that a simple S&amp;P 500
        index fund would beat a hand-picked portfolio of five
        funds-of-hedge-funds over ten years. A professional asset manager
        picked the hedge-fund side.
      </p>
      <p>
        Over the full ten years the S&amp;P 500 index fund returned about{' '}
        <strong>8.5% a year</strong>. The five funds-of-funds returned
        between <strong>0.3% and 6.5% a year</strong>. Fees ate most of
        what the hedge funds did make.
      </p>
      <blockquote>
        <p>"Performance comes, performance goes. Fees never falter."</p>
        <cite>Warren Buffett, Berkshire Hathaway 2017 annual letter</cite>
      </blockquote>

      <h2>What to buy</h2>
      <p>
        If you want zero decisions, buy one target-date retirement fund
        (Vanguard Target Retirement 2065 at 0.08%) or one total
        stock-market fund. A target-date fund shifts from stocks to bonds
        as you age. A total stock-market fund is 100% stocks. More
        growth, more short-term swings. Either works for a resident with
        30-plus years until retirement.
      </p>

      <h3>VTSAX vs VT</h3>
      <p>
        If you pick a Vanguard total stock-market fund, you have two
        common choices. VTSAX (Vanguard Total Stock Market Index Fund
        Admiral Shares) holds US stocks only. VT (Vanguard Total World
        Stock ETF) holds US and international stocks in one fund, so you
        get international exposure with a single purchase instead of
        buying a separate international fund.
      </p>
      <p>
        Expense ratios: VTSAX is 0.04%, VT is 0.06% (Vanguard, as of
        December 24, 2026). An expense ratio is the yearly fee the fund
        takes out of your money to run itself. 0.06% means $6 a year on
        every $10,000 you have in the fund. The number looks tiny, but
        it comes out every year for decades, so small differences in
        expense ratio add up to real money over a career. That's why the
        default rule is to pick the cheapest fund that covers what you
        want to own.
      </p>

      <h3>The three-fund portfolio</h3>
      <p>
        Want a little more control? The Bogleheads three-fund portfolio
        covers US stocks, international stocks, and US bonds with three
        separate index funds.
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
        The jump from 0.00% to 0.11% looks like nothing. On a $3M
        portfolio held for 30 years, it's tens of thousands of dollars.
      </p>

      <p className="source">
        Fund data from Vanguard, Fidelity, and Schwab as of late 2026.
        VTSAX and VT expense ratios from Vanguard, as of December 24,
        2026. SPIVA data: S&amp;P Dow Jones Indices, year-end 2025
        scorecard. Buffett bet results and quote: Berkshire Hathaway
        2017 shareholder letter.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
