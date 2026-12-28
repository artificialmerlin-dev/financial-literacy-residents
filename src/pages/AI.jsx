import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Is AI going to replace doctors?',
    answer: 'As of late 2026 there is no FDA-cleared tool that practices medicine autonomously in any specialty. The specialties most often predicted to be replaced, radiology and pathology, are facing shortages. AI is reshaping tasks, not jobs. The long run is honestly uncertain.',
  },
  {
    question: 'Should I pick a specialty based on AI risk?',
    answer: 'The evidence through 2026 does not support switching away from a specialty you otherwise want. Pick what you want to do. Use your money to insulate yourself against the uncertainty.',
  },
]

export default function AI() {
  const c = chapterByPath('/ai')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        What AI actually changes about physician work in 2026, and
        what to do with your money either way.
      </p>

      <h2>Takeaway</h2>
      <p>
        No specialty has seen a measurable drop in physician demand
        because of AI. The strongest effect so far is documentation
        relief, which stretches careers out rather than shortening
        them. Pick the specialty you want. Then do the money moves on
        this site. You'll be fine either way.
      </p>

      <h2>What's actually deployed</h2>
      <p>
        The FDA's running list of AI-enabled medical devices sits at
        about <strong>1,700 authorizations</strong> as of late 2026.
        Roughly <strong>three-quarters are in radiology</strong>. Most
        clear through the 510(k) pathway, meaning they're substantially
        equivalent to an older device. None are autonomous.
      </p>
      <p>
        The AMA's 2026 Physician AI Sentiment Report found{' '}
        <strong>81% of physicians report using AI in practice</strong>,
        up from 38% in 2023. Almost all of that use is administrative:
        documentation, prior auth, inbox drafting. AI making clinical
        decisions on its own, without a physician signing off, is
        still rare.
      </p>

      <h2>By specialty</h2>

      <h3>Radiology</h3>
      <p>
        The specialty everyone predicted would get replaced is in
        shortage. A 2026 analysis of US radiology job postings found
        about <strong>1,500 openings unfilled for more than two
        months</strong>. Pay is up (diagnostic radiology around $610K,
        +6.6% year over year; interventional around $635K, +10.8%).
        The 2026 Match was fully subscribed.
      </p>
      <p>
        The strongest clinical evidence is the MASAI mammography trial
        (Sweden, over 105,000 women, Lancet 2025). AI-supported
        reading raised cancer detection 29% and cut reading workload
        44%. A radiologist stays in the loop.
      </p>

      <h3>Pathology</h3>
      <p>
        Lots of hype, not much deployment. Only about{' '}
        <strong>10% of US pathology labs are fully digital</strong>,
        and you need a digital lab before you can deploy AI at all.
        The workflow substrate for replacement isn't there.
      </p>

      <h3>Primary care and internal medicine</h3>
      <p>
        Ambient scribes (DAX Copilot, Abridge, Suki) are now deployed
        at scale. A head-to-head RCT across 14 specialties and 72,000
        encounters (NEJM AI, 2025) found about a{' '}
        <strong>10% reduction in documentation time</strong>. If
        anything, scribes slightly increase physician supply by
        cutting after-hours charting.
      </p>

      <h3>Everything else</h3>
      <p>
        Dermatology AI performs about as well as dermatologists on
        prospective dermoscopy studies (JAMA Dermatology, 2026). The
        one autonomous diagnostic AI in broad primary-care use is
        IDx-DR/LumineticsCore for diabetic retinopathy, cleared back
        in 2018. It moved screening upstream into primary care rather
        than cutting ophthalmologist demand. Robotic surgery
        clearances in 2025 and 2026 (Hugo, da Vinci 5, Versius Plus,
        OTTAVA) are all surgeon-at-console systems. No FDA-cleared
        autonomous surgery on humans exists in 2026.
      </p>

      <h2>Honest uncertainty</h2>
      <p>
        The five-to-ten year picture is genuinely unknown. Foundation
        models have gotten a lot more capable since 2023, and so far
        none of that has shown up as physician job loss in any
        specialty. No one has run the 10-year experiment yet. Two
        unknowns matter most:
      </p>
      <ul>
        <li>
          Whether autonomous diagnostic tools reach broad clearance in
          radiology, pathology, or dermatology in the next five years.
          Nothing like that is cleared today.
        </li>
        <li>
          How malpractice law treats AI-assisted and AI-generated
          clinical decisions. The first few verdicts will reshape
          deployment norms.
        </li>
      </ul>

      <h2>What to do with your money</h2>
      <ul>
        <li>
          Raise your savings rate. It's the biggest insulation against
          any career-income scenario. See{' '}
          <a href="/calculator">Financial Independence</a>.
        </li>
        <li>
          Keep your loan strategy flexible. If you aren't sure about
          PSLF, stay on income-driven repayment and don't refinance
          federal loans.
        </li>
        <li>
          Buy own-occupation disability insurance during residency.
          The policies price your age and health today, not the
          future state of AI. See <a href="/insurance">Insurance</a>.
        </li>
        <li>
          Keep your clinical skills broad early on. Procedural depth,
          bedside judgment, and longitudinal relationships are the
          hardest parts for AI to touch.
        </li>
      </ul>

      <p className="source">
        FDA AI-enabled devices list (fda.gov). AMA Physician AI
        Sentiment Report, March 2026. MASAI trial, The Lancet, 2025.
        Doximity 2026 Physician Compensation Report. JAMA Dermatology,
        February 2026 meta-analysis. NEJM AI, 2025 ambient-scribe RCT.
        AAMC physician workforce projections. ACR/RSNA joint AI
        framework, October 2025.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
