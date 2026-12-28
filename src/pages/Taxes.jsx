import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

export default function Taxes() {
  const c = chapterByPath('/taxes')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        Your current bracket, and where it is headed, shapes almost every
        other financial decision during training.
      </p>

      <h2>Takeaway</h2>
      <p>
        You're in the <strong>12% federal bracket</strong> on a typical
        resident salary. Your <strong>effective</strong> federal income tax
        rate is only about <strong>8.6%</strong> of gross pay. That's low
        enough to make Roth contributions nearly automatic — you'll be in a
        32–37% bracket for the rest of your career.
      </p>

      <h2>Federal tax brackets, single filers</h2>
      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th>Rate</th>
              <th>2026 taxable income</th>
              <th>2027 taxable income</th>
            </tr>
          </thead>
          <tbody>
            <tr><td>10%</td><td>$0 – $12,400</td><td>$0 – $12,750</td></tr>
            <tr><td>12%</td><td>$12,401 – $50,400</td><td>$12,751 – $51,775</td></tr>
            <tr><td>22%</td><td>$50,401 – $105,700</td><td>$51,776 – $108,575</td></tr>
            <tr><td>24%</td><td>$105,701 – $201,775</td><td>$108,576 – $207,350</td></tr>
            <tr><td>32%</td><td>$201,776 – $256,225</td><td>$207,351 – $263,325</td></tr>
            <tr><td>35%</td><td>$256,226 – $640,600</td><td>$263,326 – $661,375</td></tr>
            <tr><td>37%</td><td>Over $640,600</td><td>Over $661,375</td></tr>
          </tbody>
        </table>
      </div>
      <p>
        Standard deduction (single): <strong>$16,100 in 2026</strong>,
        $16,600 in 2027.
      </p>

      <h3>How brackets actually work</h3>
      <p>
        You don't pay your top rate on your entire income — brackets are
        marginal. On a $65,000 salary as a single filer in 2026:
      </p>
      <ul>
        <li>Standard deduction brings taxable income to $48,900.</li>
        <li>10% on the first $12,400 = $1,240.</li>
        <li>12% on the next $36,500 = $4,380.</li>
        <li><strong>Total federal income tax: $5,620</strong>, which is 8.6% of $65,000 gross.</li>
      </ul>
      <p>
        Your marginal rate is 12% (every extra dollar of taxable income
        under $50,400 is taxed at 12%); your effective rate on gross pay is
        about 8.6%.
      </p>

      <h2>Where your rate is headed</h2>
      <p>
        As an attending earning $400,000 or more, you'll be in the 32–37%
        marginal bracket. Every dollar you contribute to a Roth account
        during residency carries a permanent built-in arbitrage — you're
        paying 12% in tax now instead of 32–37% later.
      </p>

      <h2>Tax moves that matter during residency</h2>
      <p>
        <strong>Maximize Roth contributions.</strong> Your low bracket makes
        this the optimal time to pay the tax now and let the money grow
        tax-free for decades.
      </p>
      <p>
        <strong>Student loan interest deduction.</strong> You can deduct up
        to <strong>$2,500</strong> of student loan interest paid. For 2026
        the deduction phases out between <strong>$85,000 and $100,000</strong>{' '}
        of MAGI for single filers (and $175,000–$205,000 for joint filers),
        so most residents qualify fully. This is an above-the-line
        deduction — you get it even if you take the standard deduction.
        Your servicer sends you Form 1098-E each January; any tax software
        handles the deduction automatically.
      </p>
      <p>
        <strong>HSA contributions</strong> if you have a qualifying
        high-deductible plan. HSA money is the only account with a tax
        benefit at contribution, growth, and withdrawal.
      </p>

      <h3>State income tax varies a lot</h3>
      <p>
        Texas and Florida have no state income tax. Maryland is around 7–8%
        combined state and county. California's top rate is 13.3%. This
        matters when comparing residency or attending offers.
      </p>

      <p className="source">
        2026 brackets, standard deduction, and student loan interest
        deduction phase-outs: IRS Rev. Proc. 2025-32. 2027 inflation
        adjustments: IRS Rev. Proc. 2026-35 (October 2026). Not tax advice —
        consult a tax professional for your situation.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
