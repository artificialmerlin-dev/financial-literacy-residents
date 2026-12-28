import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Roth or Traditional during residency?',
    answer: 'Almost always Roth. On a $65,000 resident salary you sit in the 12% federal bracket. As an attending you will be in the 32 to 37% bracket. Paying tax now at 12% and letting the money grow tax-free is the whole point.',
  },
  {
    question: 'What is the Roth IRA limit?',
    answer: 'For 2027 the Roth IRA contribution limit is $7,500 (unchanged from 2026). The income phase-out for single filers starts around $153,000 of modified adjusted gross income.',
  },
  {
    question: 'What is the 403(b) limit?',
    answer: 'The 2027 employee deferral limit for 401(k), 403(b), and 457 plans is $25,500. That is up from $24,500 in 2026.',
  },
]

export default function Accounts() {
  const c = chapterByPath('/accounts')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        The accounts to use, in order, with the numbers that matter for
        2026 and 2027.
      </p>

      <h2>Takeaway</h2>
      <p>
        During residency, use the Roth versions of your accounts. Capture
        your employer match first. Then a Roth IRA. Then more Roth 403(b).
        Then an HSA if you qualify. Pick a single low-cost index fund or
        target-date fund inside each account and leave it alone.
      </p>

      <h2>Priority order</h2>
      <ol>
        <li>Employer match on the 403(b) or 401(k). Free money.</li>
        <li>Max your Roth IRA ($7,500).</li>
        <li>Increase your 403(b) toward the employee limit.</li>
        <li>457(b) if your employer offers one. The limit is separate from the 403(b).</li>
        <li>HSA if you have a qualifying high-deductible health plan.</li>
        <li>Taxable brokerage account for anything left.</li>
      </ol>

      <h2>Roth vs Traditional</h2>
      <p>
        Traditional contributions lower your taxable income today. You
        pay tax when you pull the money out in retirement. It helps most
        when your current rate is higher than your expected rate later.
      </p>
      <p>
        Roth contributions use after-tax dollars. All growth and
        withdrawals come out tax-free in retirement. It helps most when
        your current rate is lower than your rate later.
      </p>
      <p>
        On a $65,000 resident salary you're in the <strong>12%</strong>{' '}
        marginal federal bracket. After the standard deduction, taxable
        income is about $48,900, which is all inside the 12% bracket. As
        an attending you'll be in the 32 to 37% bracket. Paying 12% now
        instead of 32 to 37% later is one of the best deals the tax code
        hands you during training.
      </p>

      <h2>The accounts, briefly</h2>
      <h3>403(b) or 401(k)</h3>
      <p>
        Offered through your employer. Contribute enough to capture the
        match. Pick the Roth option if available, and choose a low-cost
        total stock-market or target-date fund with an expense ratio
        under 0.15%. Stay out of the default "stable value" or actively
        managed options.
      </p>

      <h3>457(b)</h3>
      <p>
        Some hospitals offer one. The contribution limit is{' '}
        <strong>separate</strong> from the 403(b), so you can use both.
        No early-withdrawal penalty either, which is a real advantage.
      </p>

      <h3>Roth IRA</h3>
      <p>
        You open this yourself at Vanguard, Fidelity, or Schwab. During
        residency you're well under the income phase-out. Once you're an
        attending the phase-out matters and most physicians use the
        Backdoor Roth (contribute to a Traditional IRA, convert right
        away). You only need the Backdoor once your income is above
        roughly $153,000.
      </p>

      <h3>HSA</h3>
      <p>
        You need a qualifying high-deductible health plan to use one.
        It's triple tax-advantaged: pre-tax contributions, tax-free
        growth, tax-free withdrawals for medical expenses. If you can
        pay medical bills out of pocket, let the HSA sit and grow as a
        quiet retirement account.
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
            <tr><td>HSA, self-only</td><td>$4,500</td><td>$4,400</td></tr>
            <tr><td>HSA, family</td><td>$9,000</td><td>$8,750</td></tr>
            <tr><td>HSA catch-up (55+)</td><td>$1,000</td><td>$1,000</td></tr>
          </tbody>
        </table>
      </div>

      <h2>Backdoor Roth, briefly</h2>
      <p>
        Once your income tops the Roth IRA phase-out, you can still get
        money into a Roth IRA. You contribute to a Traditional IRA
        (non-deductible) and immediately convert it to Roth. No
        additional tax on the conversion, because you already paid tax on
        the contribution. It only works cleanly if you have no other
        pre-tax IRA balances (the pro-rata rule). During residency you
        don't need this. Just contribute straight to a Roth IRA.
      </p>

      <p className="source">
        2026 limits: IRS Notice 2025-67. 2027 retirement limits: IRS
        Notice 2026-66 (November 2026). 2027 HSA limits: IRS Rev. Proc.
        2026-24.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
