import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Is AI going to replace doctors?',
    answer: 'As of late 2026 there is no FDA-cleared tool that practices medicine autonomously in any specialty, and the specialties most often predicted to be replaced — radiology and pathology — are currently facing shortages, not surpluses. The honest answer is that AI is reshaping tasks, not jobs, and the long-run picture is genuinely uncertain.',
  },
  {
    question: 'Should I pick a specialty based on AI risk?',
    answer: 'The evidence through 2026 does not support switching away from a specialty you otherwise want. Pick what you want to do; use your money to insulate yourself against uncertainty.',
  },
]

export default function AI() {
  const c = chapterByPath('/ai')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        A balanced look at what AI is actually doing to physician work in
        2026 — and the money moves that hold up whichever way the labor
        market ends up going.
      </p>

      <h2>Takeaway</h2>
      <p>
        No specialty has seen a measurable decline in physician demand
        because of AI. The strongest effect so far is documentation relief,
        which modestly extends careers rather than shortens them. Pick the
        specialty you actually want. Then do a few boring things with your
        money — high savings rate, broad skills, real emergency fund,
        flexible loan plan — that pay off whether AI takes off, stalls, or
        lands somewhere in between.
      </p>

      <h2>What's actually deployed in 2026</h2>
      <p>
        The FDA's running list of AI-enabled medical devices sits at about{' '}
        <strong>1,700 authorizations</strong> as of its late-2026 update.
        Roughly <strong>three-quarters are in radiology</strong>;
        cardiovascular and neurology are distant seconds. Most clear
        through the 510(k) pathway, meaning they're substantially
        equivalent to an older device — they are not autonomous.
      </p>
      <p>
        The AMA's 2026 Physician AI Sentiment Report found{' '}
        <strong>81% of physicians report using AI in practice</strong>, up
        from 38% in 2023. Almost all of that use is administrative:
        documentation, prior authorization, inbox drafting. AI that makes
        clinical decisions on its own — without a physician signing off —
        is still rare.
      </p>

      <h2>By specialty</h2>

      <h3>Radiology</h3>
      <p>
        The specialty most often predicted to be replaced is currently in
        shortage. A 2026 analysis of US radiology job postings found roughly{' '}
        <strong>1,500 openings unfilled for more than two months</strong>.
        Compensation is up (diagnostic radiology around $610K, +6.6% year
        over year; interventional around $635K, +10.8%). The 2026 Match was
        fully subscribed, with only a handful of unfilled slots.
      </p>
      <p>
        On the clinical side, the <strong>MASAI trial</strong> (Sweden,
        over 105,000 women, <em>Lancet</em> 2025) found AI-supported
        mammography increased cancer detection 29% and cut reading workload
        44% compared with standard double-reading. A radiologist stays in
        the loop — AI is doing augmentation, not replacement. Large-vessel
        occlusion triage tools (Viz.ai, RapidAI) meaningfully shorten
        door-to-puncture times but have not shown statistically significant
        improvements in patient outcomes and still miss cases a radiologist
        wouldn't.
      </p>

      <h3>Pathology</h3>
      <p>
        Task-based exposure analyses rank pathology as the specialty with
        the most automatable tasks. In practice, only about{' '}
        <strong>10% of US pathology labs are fully digital</strong>, and
        that's a prerequisite for AI deployment. Society guidelines
        (Digital Pathology Association, 2026) treat AI as
        validation-required augmentation. The workflow substrate for
        replacement doesn't exist yet.
      </p>

      <h3>Primary care and internal medicine</h3>
      <p>
        Ambient scribes (DAX Copilot, Abridge, Suki) are now deployed at
        scale — Abridge is in Kaiser Permanente and the VA; Mass General
        Brigham extended ambient AI to all of its roughly 8,000 outpatient
        physicians in September 2026. A head-to-head RCT across 14
        specialties and 72,000 encounters (NEJM AI, 2025) found about a{' '}
        <strong>10% reduction in documentation time</strong> and a modest
        signal on burnout — meaningful, not transformative. If anything,
        scribes slightly <em>increase</em> effective physician supply by
        reducing after-hours charting.
      </p>

      <h3>Dermatology, ophthalmology, ED</h3>
      <p>
        A 2026 <em>JAMA Dermatology</em> meta-analysis found AI alone was
        statistically indistinguishable from dermatologists on prospective
        dermoscopy studies. For ophthalmology, autonomous diabetic
        retinopathy screening (IDx-DR / LumineticsCore, cleared 2018) is
        deployed at over a thousand primary care sites but has moved
        screening upstream rather than reducing ophthalmologist demand. In
        the ED, AI-driven sepsis detection has shown real mortality
        benefits in observational studies. In each case, the work is being
        augmented or redistributed — not eliminated.
      </p>

      <h3>Surgery</h3>
      <p>
        Major 2025–2026 robotic surgery clearances (Medtronic Hugo,
        Intuitive da Vinci 5, CMR Versius Plus, J&amp;J OTTAVA) are all{' '}
        <strong>surgeon-at-console</strong> systems. There is no FDA-
        cleared autonomous surgery on humans in 2026.
      </p>

      <h2>What the physician associations are saying</h2>
      <p>
        The AMA's November 2026 policy position: AI can augment but cannot
        be licensed, titled, or certified to practice medicine. The AAMC's
        physician shortage projection — a shortfall of 13,500–86,000
        physicians by 2036 — does not yet factor in AI productivity
        effects. HRSA estimates roughly a 96,000 FTE physician shortage in
        2026. Several large economic analyses (Brookings, NBER) model AI
        as a productivity complement rather than a substitute, with most
        savings in administrative efficiency.
      </p>

      <h2>Honest uncertainty</h2>
      <p>
        The five-to-ten year picture is genuinely unknown. Foundation-model
        capability has grown fast since 2023, and so far none of that
        growth has shown up as physician job loss in any specialty. Absence
        of evidence is not evidence of absence. Specific unknowns that
        matter financially:
      </p>
      <ul>
        <li>
          How malpractice law treats AI-assisted and AI-generated clinical
          decisions. The first few verdicts will reshape deployment norms.
        </li>
        <li>
          Whether autonomous diagnostic tools will reach broad clearance
          in radiology, pathology, or dermatology in the next five years.
          Nothing like that is cleared today.
        </li>
        <li>
          Whether productivity gains from documentation AI will
          meaningfully relieve the physician shortage — which would soften
          demand without reducing head counts.
        </li>
        <li>
          Whether applicant flight from "AI-exposed" specialties creates
          artificial shortages (and higher compensation) in those same
          specialties — a pattern that has already played out in radiology
          over the past decade.
        </li>
      </ul>

      <h2>What this means for your money</h2>
      <p>
        Nothing in the 2026 evidence base is a reason to materially change
        your financial plan. But a few boring moves pay off whether the
        labor market shifts or not:
      </p>
      <ul>
        <li>
          <strong>Raise your savings rate.</strong> This is the single
          biggest insulation against any career-income scenario — AI,
          burnout, early retirement, or just changing your mind. See{' '}
          <a href="/calculator">Financial Independence</a>.
        </li>
        <li>
          <strong>Keep a real emergency fund.</strong> Three to six months
          of expenses in a high-yield savings account during residency,
          building toward 6–12 months as an attending. This buys time
          through a job loss, licensure issue, or career change.
        </li>
        <li>
          <strong>Avoid lifestyle inflation at the attending jump.</strong>{' '}
          Resist the urge to lock in a big mortgage, a leased car, or a
          private-school tuition the moment the salary bump arrives. Every
          fixed cost you avoid is optionality you keep.
        </li>
        <li>
          <strong>Keep loan strategy flexible.</strong> If you aren't sure
          about PSLF, stay on income-driven repayment and do not refinance
          federal loans. That decision is one-way.
        </li>
        <li>
          <strong>Buy own-occupation disability insurance during
          residency.</strong> The policies care about your current age and
          health, not the future state of AI. See{' '}
          <a href="/insurance">Insurance</a>.
        </li>
        <li>
          <strong>Keep your clinical skills broad early on.</strong>{' '}
          Procedural depth, bedside judgment, longitudinal
          relationships — the things AI is least able to replicate — are
          also the things that make you portable across employers and
          settings.
        </li>
      </ul>

      <p className="source">
        FDA AI-enabled devices list (fda.gov). AMA Physician AI Sentiment
        Report, March 2026. SBU/MASAI trial, <em>The Lancet</em>, 2025.
        Doximity 2026 Physician Compensation Report. JAMA Dermatology,
        February 2026 meta-analysis. NEJM AI, 2025 ambient-scribe RCT.
        Brookings, "AI in Health Care," April 2025. AAMC physician
        workforce projections. ACR/RSNA joint AI framework, October 2025.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
