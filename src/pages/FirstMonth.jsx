import { Link } from 'react-router-dom'
import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

export default function FirstMonth() {
  const c = chapterByPath('/first-month')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        A short list of things to do in your first month of residency. Nothing on
        it takes more than an evening; most take minutes. The rest of the site
        can wait.
      </p>

      <ol className="checklist">
        <li>
          <strong>Open a checking account you won't be charged for.</strong>
          A free checking account at a bank or credit union with no monthly fee
          is enough. Direct-deposit your paycheck into it.
        </li>
        <li>
          <strong>Set up your 403(b) or 401(k) with at least the match.</strong>
          Log in to your employer's retirement portal. Set your deferral to at
          least the percentage your hospital matches — that match is free money.
          Choose the <em>Roth</em> option if it's available, and pick a low-cost
          target-date fund or total-stock-market index fund. See{' '}
          <Link to="/accounts">Retirement Accounts</Link>.
        </li>
        <li>
          <strong>Open a Roth IRA.</strong>
          Go to Vanguard, Fidelity, or Schwab and open a Roth IRA in your own
          name. You don't have to fund it immediately — just open it so you can
          contribute by April of next year. See{' '}
          <Link to="/accounts">Retirement Accounts</Link>.
        </li>
        <li>
          <strong>Get your student loans onto the right repayment plan.</strong>
          Log in at <a href="https://studentaid.gov" target="_blank" rel="noopener noreferrer">studentaid.gov</a>,
          check that you're on an income-driven plan (PAYE or IBR), and confirm
          your servicer has your current income. If you were on SAVE, you have
          90 days from your servicer's notice to pick a new plan. See{' '}
          <Link to="/loans">Student Loans</Link>.
        </li>
        <li>
          <strong>Decide whether you're going for PSLF.</strong>
          If you'll work at a nonprofit hospital or academic center, you're
          probably on the PSLF path — submit the PSLF Employer Certification
          form every year. If you don't know yet, stay on income-driven
          repayment and don't refinance; that keeps every option open. See{' '}
          <Link to="/loans">Student Loans</Link>.
        </li>
        <li>
          <strong>Get a disability insurance quote.</strong>
          Email an independent disability-insurance broker and ask for quotes
          from two or three of the big physician carriers. Residency rates lock
          in your health and age — they are the cheapest they'll ever be. See{' '}
          <Link to="/insurance">Disability and Life Insurance</Link>.
        </li>
        <li>
          <strong>Buy term life insurance only if someone depends on your income.</strong>
          If you're single and nobody depends on your paycheck, skip it for
          now. If a spouse or child does, a 20- or 30-year level term policy
          is cheap and simple. See{' '}
          <Link to="/insurance">Disability and Life Insurance</Link>.
        </li>
        <li>
          <strong>Set a small automatic transfer to savings.</strong>
          Even $100 per paycheck into a separate high-yield savings account
          starts building the one- to three-month emergency fund you want
          before training ends.
        </li>
      </ol>

      <h2>Things you don't need to do yet</h2>
      <p>
        You don't need a financial advisor. You don't need whole life
        insurance. You don't need to buy a house, open a brokerage account,
        or pick individual stocks. You don't need to study every corner of
        the tax code. These can all wait — some of them forever.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
