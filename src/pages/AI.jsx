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
        A balanced look at what AI is doing to physician work in 2026,
        and the money moves that hold up whichever way the labor market
        goes.
      </p>

      <h2>Takeaway</h2>
      <p>
        No specialty has seen a measurable drop in physician demand
        because of AI. The strongest effect so far is documentation
        relief, which actually stretches careers out rather than
        shortening them. Pick the specialty you want. Then do a few
        boring things with your money (save hard, keep skills broad,
        build a real emergency fund, keep your loan plan flexible) so
        you're fine whether AI takes off, stalls, or lands somewhere in
        between.
      </p>

      <h2>What's actually deployed in 2026</h2>
      <p>
        The FDA's running list of AI-enabled medical devices sits at
        about <strong>1,700 authorizations</strong> as of its late-2026
        update. Roughly <strong>three-quarters are in radiology</strong>.
        Cardiovascular and neurology are distant seconds. Most clear
        through the 510(k) pathway, meaning they're substantially
        equivalent to an older device. None of them are autonomous.
      </p>
      <p>
        The AMA's 2026 Physician AI Sentiment Report found{' '}
        <strong>81% of physicians report using AI in practice</strong>,
        up from 38% in 2023. Almost all of that use is administrative.
        Documentation. Prior authorization. Inbox drafting. AI that
        makes clinical decisions on its own, without a physician signing
        off, is still rare.
      </p>

      <h2>By specialty</h2>

      <h3>Radiology</h3>
      <p>
        The specialty everyone predicted would get replaced is in
        shortage. A 2026 analysis of US radiology job postings found
        about <strong>1,500 openings unfilled for more than two
        months</strong>. Pay is up (diagnostic radiology around $610K,
        +6.6% year over year; interventional around $635K, +10.8%). The
        2026 Match was fully subscribed, with only a handful of unfilled
        slots.
      </p>
      <p>
        On the clinical side, the MASAI trial (Sweden, over 105,000
        women, Lancet 2025) found AI-supported mammography increased
        cancer detection 29% and cut reading workload 44% compared with
        standard double-reading. A radiologist stays in the loop. AI
        augments, it doesn't replace. Large-vessel occlusion triage
        tools (Viz.ai, RapidAI) meaningfully shorten door-to-puncture
        times, but they haven't shown statistically significant
        improvements in patient outcomes, and they still miss cases a
        radiologist wouldn't.
      </p>

      <h3>Pathology</h3>
      <p>
        Task-based exposure analyses rank pathology as the specialty
        with the most automatable work. In practice, only about{' '}
        <strong>10% of US pathology labs are fully digital</strong>, and
        that's a prerequisite for AI deployment. Society guidelines
        (Digital Pathology Association, 2026) treat AI as augmentation
        that requires validation. The workflow substrate for replacement
        isn't there yet.
      </p>

      <h3>Primary care and internal medicine</h3>
      <p>
        Ambient scribes (DAX Copilot, Abridge, Suki) are deployed at
        scale. Abridge is in Kaiser Permanente and the VA. Mass General
        Brigham extended ambient AI to all of its roughly 8,000
        outpatient physicians in September 2026. A head-to-head RCT
        across 14 specialties and 72,000 encounters (NEJM AI, 2025)
        found about a <strong>10% reduction in documentation time</strong>{' '}
        and a modest signal on burnout. Meaningful. Not transformative.
        If anything, scribes slightly increase effective physician
        supply by cutting after-hours charting.
      </p>

      <h3>Dermatology, ophthalmology, ED</h3>
      <p>
        A 2026 JAMA Dermatology meta-analysis found AI alone was
        statistically indistinguishable from dermatologists on
        prospective dermoscopy studies. For ophthalmology, autonomous
        diabetic retinopathy screening (IDx-DR / LumineticsCore, cleared
        2018) is deployed at over a thousand primary care sites. It
        moved screening upstream rather than cutting ophthalmologist
        demand. In the ED, AI-driven sepsis detection has shown real
        mortality benefits in observational studies. In each case the
        work is augmented or redistributed, not eliminated.
      </p>

      <h3>Surgery</h3>
      <p>
        The big 2025 and 2026 robotic surgery clearances (Medtronic
        Hugo, Intuitive da Vinci 5, CMR Versius Plus, J&amp;J OTTAVA)
        are all surgeon-at-console systems. There is no FDA-cleared
        autonomous surgery on humans in 2026.
      </p>

      <h2>What the physician associations say</h2>
      <p>
        The AMA's November 2026 policy position: AI can augment, it
        can't be licensed, titled, or certified to practice medicine.
        The AAMC's physician shortage projection is a shortfall of
        13,500 to 86,000 physicians by 2036, and it doesn't yet factor
        in AI productivity effects. HRSA estimates roughly a 96,000 FTE
        physician shortage in 2026. Large economic analyses (Brookings,
        NBER) treat AI as a productivity complement rather than a
        substitute, with most savings in administrative efficiency.
      </p>

      <h2>Honest uncertainty</h2>
      <p>
        The five-to-ten year picture is genuinely unknown. Foundation
        models have gotten a lot more capable since 2023, and so far
        none of that has shown up as physician job loss in any
        specialty. Absence of evidence isn't evidence of absence. A few
        unknowns that actually matter for your money:
      </p>
      <ul>
        <li>
          How malpractice law treats AI-assisted and AI-generated
          clinical decisions. The first few verdicts will reshape
          deployment norms.
        </li>
        <li>
          Whether autonomous diagnostic tools reach broad clearance in
          radiology, pathology, or dermatology in the next five years.
          Nothing like that is cleared today.
        </li>
        <li>
          Whether documentation AI relieves the physician shortage
          enough to soften demand without cutting head counts.
        </li>
        <li>
          Whether applicant flight from "AI-exposed" specialties creates
          artificial shortages (and higher pay) in those same
          specialties. That pattern has already played out in radiology
          over the past decade.
        </li>
      </ul>

      <h2>What this means for your money</h2>
      <p>
        Nothing in the 2026 evidence base is a reason to materially
        change your financial plan. But a few boring moves pay off
        whichever way the labor market moves:
      </p>
      <ul>
        <li>
          Raise your savings rate. It's the biggest insulation against
          any career scenario, whether that's AI, burnout, early
          retirement, or just changing your mind. See{' '}
          <a href="/calculator">Financial Independence</a>.
        </li>
        <li>
          Keep a real emergency fund. Three to six months of expenses
          in a high-yield savings account during residency, building
          toward 6 to 12 months as an attending. That buys time through
          a job loss, licensure issue, or career change.
        </li>
        <li>
          Avoid lifestyle inflation when the attending check hits.
          Don't lock in a big mortgage, a leased car, or private-school
          tuition the moment the salary bump arrives. Every fixed cost
          you avoid is optionality you keep.
        </li>
        <li>
          Keep your loan strategy flexible. If you aren't sure about
          PSLF, stay on income-driven repayment and don't refinance
          federal loans. That decision is one-way.
        </li>
        <li>
          Buy own-occupation disability insurance during residency. The
          policies care about your age and health today, not the future
          state of AI. See <a href="/insurance">Insurance</a>.
        </li>
        <li>
          Keep your clinical skills broad early on. Procedural depth,
          bedside judgment, longitudinal relationships. Those are the
          hardest parts for AI to touch, and they're what makes you
          portable across employers and settings.
        </li>
      </ul>

      <p className="source">
        FDA AI-enabled devices list (fda.gov). AMA Physician AI
        Sentiment Report, March 2026. SBU/MASAI trial, The Lancet,
        2025. Doximity 2026 Physician Compensation Report. JAMA
        Dermatology, February 2026 meta-analysis. NEJM AI, 2025
        ambient-scribe RCT. Brookings, "AI in Health Care," April 2025.
        AAMC physician workforce projections. ACR/RSNA joint AI
        framework, October 2025.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
