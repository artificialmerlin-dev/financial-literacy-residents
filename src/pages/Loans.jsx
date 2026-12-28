import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Should I pursue PSLF?',
    answer: 'If you plan to work at a nonprofit hospital or academic center after training, probably yes. PSLF cancels your remaining federal balance after 120 qualifying monthly payments, tax-free. Residency payments count.',
  },
  {
    question: 'What happened to SAVE?',
    answer: 'A court struck down the SAVE plan in March 2026. Your servicer has sent (or will send) a notice. You have 90 days from that notice to pick a new income-driven plan, or you get moved onto a standard plan.',
  },
  {
    question: 'What is the new RAP plan?',
    answer: 'The Repayment Assistance Plan, created by the 2025 tax law, took effect July 1, 2026. Payments scale with AGI, from a $10 monthly floor at low income up to 10% at high income, based on full AGI (not discretionary). Forgiveness is at 30 years.',
  },
]

export default function Loans() {
  const c = chapterByPath('/loans')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        Decide up front whether you're going for Public Service Loan
        Forgiveness.
      </p>

      <h2>Takeaway</h2>
      <p>
        Stay on an income-driven repayment (IDR) plan during residency.
        Don't refinance federal loans until you're sure you aren't going
        for PSLF. Refinanced loans can't be moved back to federal
        programs. If you'll work at a nonprofit after training, PSLF
        usually wins. If not, pay the loans off fast in your first few
        attending years.
      </p>

      <h2>The two paths</h2>
      <p>
        PSLF cancels your remaining federal balance after 120 qualifying
        monthly payments. That's 10 years of full-time work for a
        501(c)(3) employer. Most academic medical centers, teaching
        hospitals, and VA hospitals qualify. Forgiveness is tax-free.
        $0 payments count toward the 120 as long as you're on an IDR
        plan, so residency years get you a long way there. A five-year
        residency shows up to your first attending job with 60 of the
        120 payments already done.
      </p>
      <p>
        If you're going for PSLF, keep your residency payments as low as
        possible. Every extra dollar you pay is a dollar that would have
        been forgiven.
      </p>
      <p>
        If you'll work in private practice or a for-profit group, PSLF
        isn't available. Stay on IDR during residency so payments are
        cheap. As an attending, throw everything you can at the loan
        principal. Plenty of physicians clear $200,000-plus in a few
        years. After residency, refinancing to a lower rate can save
        tens of thousands in interest, but only if you're sure PSLF is
        off your path.
      </p>

      <h2>The IDR plans today</h2>
      <p>
        PAYE charges 10% of discretionary income with forgiveness after
        20 years. Most residents pursuing PSLF used it. The 2025 tax
        law ends PAYE for everyone by{' '}
        <strong>July 1, 2028</strong>. New borrowers on or after July 1,
        2026 never had access. Already on PAYE? Stay on it until the
        sunset date.
      </p>
      <p>
        IBR charges 10 to 15% of discretionary income depending on when
        you borrowed. Forgiveness after 20 to 25 years. Still open for
        existing borrowers.
      </p>
      <p>
        RAP, the Repayment Assistance Plan, took effect July 1, 2026.
        Payments scale with AGI, from a $10 monthly floor at low income
        up to 10% at high income. It's based on full AGI, not
        discretionary income. Forgiveness is at 30 years. At physician
        incomes, RAP payments come out higher than PAYE.
      </p>
      <p>
        SAVE is dead. A federal court struck it down in March 2026.
        Your servicer sends a notice and you have{' '}
        <strong>90 days from that notice</strong> to choose another IDR
        plan, or you're moved onto a standard plan. Months you spent in
        SAVE forbearance don't count toward PSLF or IDR forgiveness. A
        buyback may be available for some months. Check with your
        servicer.
      </p>

      <h2>The cardinal rule</h2>
      <p>
        Never refinance federal loans if there's any chance you'll
        pursue PSLF. Refinancing turns federal loans into private loans
        and permanently disqualifies them from PSLF, IDR, and federal
        protections.
      </p>

      <h2>Where to run the real numbers</h2>
      <ul>
        <li>
          <a href="https://studentaid.gov/loan-simulator" target="_blank" rel="noopener noreferrer">Federal Student Aid Loan Simulator</a>.
          The official tool. It connects to your actual loan data and
          compares plans.
        </li>
        <li>
          <a href="https://students-residents.aamc.org/financial-aid-resources/medloans-organizer-and-calculator-mloc" target="_blank" rel="noopener noreferrer">AAMC MedLoans Organizer</a>.
          Free for trainees at AAMC member schools. Built for medical
          loans.
        </li>
        <li>
          <a href="https://www.studentloanplanner.com/free-student-loan-calculator/" target="_blank" rel="noopener noreferrer">Student Loan Planner</a>.
          Compares PSLF, RAP, IBR, PAYE, and refinancing side by side.
        </li>
      </ul>
      <p>
        For complicated situations like married filing separately, a
        paid consult with a student-loan specialist usually pays for
        itself.
      </p>

      <p className="source">
        PSLF rules: U.S. Department of Education. SAVE ruling: Eighth
        Circuit, March 2026. PAYE sunset, RAP: Public Law 119-21
        (OBBBA), 2025.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
