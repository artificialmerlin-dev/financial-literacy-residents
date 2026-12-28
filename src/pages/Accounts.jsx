import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Roth or Traditional during residency?',
    answer: 'Almost always Roth. A resident on a $65,000 salary sits in the 12% federal bracket. As an attending you will likely be in the 32–37% bracket. Paying tax now at the lower rate and letting the money grow tax-free is the whole argument.',
  },
  {
    question: 'What is the Roth IRA limit?',
    answer: 'For 2027 the Roth IRA contribution limit is $7,500 (unchanged from 2026). The income phase-out for single filers begins around $153,000 of modified adjusted gross income.',
  },
  {
    question: 'What is the 403(b) limit?',
    answer: 'The 2027 employee deferral limit for 401(k), 403(b), and 457 plans is $25,500 (up from $24,500 in 2026).',
  },
]

export default function Accounts() {
  const c = chapterByPath('/accounts')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        A short list of accounts to use, in order, and the numbers that matter
        for 2026 and 2027.
      </p>

      <h2>Takeaway</h2>
      <p>
        During residency, use the Roth versions of your accounts. Capture any
        employer match first; then a Roth IRA; then more Roth 403(b); then an
        HSA if you have a qualifying plan. Pick a single low-cost index fund
        or target-date fund inside each account and stop touching it.
      </p>

      <h2>Priority order</h2>
      <ol>
        <li>Employer match on the 403(b) or 401(k). This is free money.</li>
        <li>Max your Roth IRA ($7,500).</li>
        <li>Increase your 403(b) contributions toward the employee limit.</li>
        <li>457(b) if your employer offers one — the limit is separate from the 403(b).</li>
        <li>HSA if you have a qualifying high-deductible health plan.</li>
        <li>Taxable brokerage account for anything left.</li>
      </ol>

      <h2>Roth vs Traditional</h2>
      <p>
        <strong>Traditional</strong> contributions reduce your taxable income
        today; you pay tax when you withdraw in retirement. This helps most
        when your current tax rate is higher than your expected retirement
        rate.
      </p>
      <p>
        <strong>Roth</strong> contributions are made with after-tax dollars;
        all growth and withdrawals are tax-free in retirement. This helps most
        when your current tax rate is lower than your expected retirement
        rate.
      </p>
      <p>
        As a resident on a $65,000 salary, you're in the <strong>12%</strong>{' '}
        marginal federal bracket (after the standard deduction, taxable
        income is around $48,900, which is entirely inside the 12% bracket).
        As an attending you'll be in the 32–37% bracket. Paying tax at 12%
        now instead of 32–37% later is one of the biggest financial moves
        available during training.
      </p>

      <h2>The accounts, briefly</h2>
      <h3>403(b) or 401(k)</h3>
      <p>
        Through your employer. Always contribute enough to capture the match.
        Choose the Roth option if available, and pick a low-cost total
        stock-market or target-date fund with an expense ratio under 0.15%.
        Avoid default "stable value" or actively managed options.
      </p>

      <h3>457(b)</h3>
      <p>
        Offered by some hospitals. The contribution limit is{' '}
        <strong>separate</strong> from the 403(b), so you can stack both. No
        early-withdrawal penalty, which is a meaningful advantage.
      </p>

      <h3>Roth IRA</h3>
      <p>
        You open this yourself at Vanguard, Fidelity, or Schwab. During
        residency you're well under the income phase-out. After residency the
        phase-out matters and most physicians use the Backdoor Roth (contribute
        to a Traditional IRA, convert immediately). You only need the Backdoor
        once your income exceeds roughly $153,000.
      </p>

      <h3>HSA</h3>
      <p>
        Requires a qualifying high-deductible health plan. Triple tax-
        advantaged: pre-tax contributions, tax-free growth, tax-free
        withdrawals for medical expenses. If you can pay medical costs out
        of pocket, let the HSA grow as a stealth retirement account.
      </p>

      <h2>Contribution limits</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Account</th>
              <th>2027</th>
              <th>2026</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>401(k)/403(b)/457 employee deferral</td><td>$25,500</td><td>$24,500</td></tr>
            <tr><td>401(k) catch-up (age 50+)</td><td>$8,500</td><td>$8,000</td></tr>
            <tr><td>401(k) super-catch-up (ages 60–63)</td><td>$11,750</td><td>$11,250</td></tr>
            <tr><td>IRA (Traditional / Roth)</td><td>$7,500</td><td>$7,500</td></tr>
            <tr><td>IRA catch-up (50+)</td><td>$1,100</td><td>$1,100</td></tr>
            <tr><td>HSA — self-only</td><td>$4,500</td><td>$4,400</td></tr>
            <tr><td>HSA — family</td><td>$9,000</td><td>$8,750</td></tr>
            <tr><td>HSA catch-up (55+)</td><td>$1,000</td><td>$1,000</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Backdoor Roth, briefly</h2>
      <p>
        Once your income exceeds the Roth IRA phase-out, you can still get
        money into a Roth IRA by contributing to a Traditional IRA
        (non-deductible) and immediately converting it to Roth. The
        conversion triggers no additional tax because you already paid tax
        on the contribution. The strategy only works cleanly if you have no
        other pre-tax IRA balances (the pro-rata rule). During residency you
        don't need it — contribute directly to a Roth IRA.
      </p>

      <p className="source">
        2026 limits: IRS Notice 2025-67. 2027 retirement limits: IRS Notice
        2026-66 (November 2026). 2027 HSA limits: IRS Rev. Proc. 2026-24.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
