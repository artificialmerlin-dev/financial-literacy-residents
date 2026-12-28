import LoanCalculator from '../components/LoanCalculator'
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
    answer: 'A court struck down the SAVE plan in March 2026. Your servicer has sent (or will send) a notice; you have 90 days from that notice to pick a new income-driven plan or you will be moved onto a standard plan.',
  },
  {
    question: 'What is the new RAP plan?',
    answer: 'The Repayment Assistance Plan, created by the 2025 tax law, took effect July 1, 2026. It bases payments on 1–10% of full AGI (not discretionary income), with forgiveness after 30 years. It produces higher payments than PAYE at physician incomes.',
  },
]

export default function Loans() {
  const c = chapterByPath('/loans')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        Decide one thing up front: are you going for Public Service Loan
        Forgiveness, or are you paying your loans off aggressively as an
        attending? Everything else follows.
      </p>

      <h2>Takeaway</h2>
      <p>
        Stay on an income-driven repayment (IDR) plan during residency. Do
        not refinance federal loans until you're sure you aren't pursuing
        PSLF — refinancing is one-way and permanent. If you'll be at a
        nonprofit employer after training, PSLF is usually the lowest-cost
        path; if not, plan to pay the loans off aggressively over 2–5
        attending years.
      </p>

      <h2>The two paths</h2>
      <p>
        <strong>PSLF.</strong> Public Service Loan Forgiveness cancels the
        remaining federal balance after 120 qualifying monthly payments —
        10 years — while working full-time for a 501(c)(3) employer. Most
        academic medical centers, teaching hospitals, and VA hospitals
        qualify. Forgiveness is tax-free. $0 payments count toward the 120
        as long as you're on an IDR plan, so residency years do heavy
        lifting: a five-year residency can arrive at your attending job
        with 60 of the 120 payments already done.
      </p>
      <p>
        If you're going for PSLF, your goal during residency is to{' '}
        <strong>minimize</strong> payments. Every extra dollar paid is a
        dollar that would have been forgiven.
      </p>
      <p>
        <strong>Aggressive repayment.</strong> If you'll work in private
        practice or for a for-profit group, PSLF isn't available. Stay on
        IDR during residency to keep payments low, then as an attending
        redirect as much income as you can toward the loan principal. Many
        physicians clear $200,000+ in two or three years of focused
        repayment. After residency, refinancing to a lower rate can save
        tens of thousands in interest — but only if you're certain you're
        not going for PSLF.
      </p>

      <h2>The IDR plans today</h2>
      <p>
        <strong>PAYE</strong> charges 10% of discretionary income with
        forgiveness after 20 years. It has been the preferred plan for
        residents pursuing PSLF. The 2025 tax law ends PAYE for everyone by{' '}
        <strong>July 1, 2028</strong>. New borrowers on or after July 1,
        2026 never had access. If you're already on PAYE, stay on it until
        the sunset date.
      </p>
      <p>
        <strong>IBR</strong> charges 10–15% of discretionary income
        (depending on when you borrowed) with forgiveness after 20–25
        years. Still available for existing borrowers.
      </p>
      <p>
        <strong>RAP</strong> — the Repayment Assistance Plan — took effect
        July 1, 2026. Payments are 1–10% of full AGI, not discretionary
        income, with forgiveness after 30 years. At physician incomes RAP
        produces higher monthly payments than PAYE.
      </p>
      <p>
        <strong>SAVE</strong> is dead. A federal court struck it down in
        March 2026. Your servicer sends a notice; you have{' '}
        <strong>90 days from that notice</strong> to choose another IDR
        plan or you'll be moved onto a standard plan. Months in SAVE
        forbearance do not count toward PSLF or IDR forgiveness.
      </p>

      <h2>The cardinal rule</h2>
      <p>
        <strong>Never refinance federal loans if there is any chance you
        will pursue PSLF.</strong> Refinancing converts federal loans to
        private loans, permanently disqualifying them from PSLF, IDR, and
        federal protections. The decision is irreversible.
      </p>

      <h2>Where to run the real numbers</h2>
      <ul>
        <li>
          <a href="https://studentaid.gov/loan-simulator" target="_blank" rel="noopener noreferrer">Federal Student Aid Loan Simulator</a>{' '}
          — the official tool. Connects to your actual loan data and compares plans.
        </li>
        <li>
          <a href="https://students-residents.aamc.org/financial-aid-resources/medloans-organizer-and-calculator-mloc" target="_blank" rel="noopener noreferrer">AAMC MedLoans Organizer</a>{' '}
          — free for trainees at AAMC member schools; built for medical loans.
        </li>
        <li>
          <a href="https://www.studentloanplanner.com/free-student-loan-calculator/" target="_blank" rel="noopener noreferrer">Student Loan Planner</a>{' '}
          — compares PSLF, RAP, IBR, PAYE, and refinancing side by side.
        </li>
      </ul>
      <p>
        For complex situations — married filing separately, mixed federal and
        private loans, fellowship on top of residency — a paid consultation
        with a student-loan specialist is often worth it.
      </p>

      <LoanCalculator />

      <p className="source">
        PSLF rules: U.S. Department of Education. SAVE ruling: Eighth
        Circuit, March 2026. PAYE sunset, RAP: Public Law 119-21
        (OBBBA), 2025.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
