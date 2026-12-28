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
        Do these in your first month. Most take minutes. The rest of the
        site can wait.
      </p>

      <ol className="checklist">
        <li>
          <strong>Open a checking account you don't pay fees on.</strong>
          Any free checking account at a bank or credit union works. Direct-
          deposit your paycheck into it.
        </li>
        <li>
          <strong>Set up your 403(b) or 401(k) with at least the match.</strong>
          Log in to your employer's retirement portal. Set your deferral to
          the percentage your hospital matches. That's free money. Pick the
          Roth option if it's offered, and choose a low-cost target-date
          fund or total-stock-market index fund. More in{' '}
          <Link to="/accounts">Retirement Accounts</Link>.
        </li>
        <li>
          <strong>Open a Roth IRA.</strong>
          Go to Vanguard, Fidelity, or Schwab and open one in your name.
          You don't have to fund it today. Just open it so you can
          contribute by April of next year. More in{' '}
          <Link to="/accounts">Retirement Accounts</Link>.
        </li>
        <li>
          <strong>Get your student loans onto the right plan.</strong>
          Log in at <a href="https://studentaid.gov" target="_blank" rel="noopener noreferrer">studentaid.gov</a>.
          Check that you're on an income-driven plan (PAYE or IBR) and
          that your servicer has your current income. If you were on SAVE,
          you have 90 days from your servicer's notice to pick a new plan.
          More in <Link to="/loans">Student Loans</Link>.
        </li>
        <li>
          <strong>Decide if you're going for PSLF.</strong>
          If you'll work at a nonprofit hospital or academic center,
          you're probably on the PSLF path. Submit the PSLF Employer
          Certification form every year. If you don't know yet, stay on
          income-driven repayment and don't refinance. That keeps every
          option open. More in <Link to="/loans">Student Loans</Link>.
        </li>
        <li>
          <strong>Get a disability insurance quote.</strong>
          Email an independent disability-insurance broker and ask for
          quotes from two or three of the big physician carriers. Your
          health and age set the price, and they're the cheapest they'll
          ever be right now. More in{' '}
          <Link to="/insurance">Disability and Life Insurance</Link>.
        </li>
        <li>
          <strong>Buy term life insurance only if someone depends on your paycheck.</strong>
          Single with no dependents? Skip it. Spouse or kid? A 20- or
          30-year level term policy is cheap and simple. More in{' '}
          <Link to="/insurance">Disability and Life Insurance</Link>.
        </li>
        <li>
          <strong>Set up a small automatic transfer to savings.</strong>
          Even $100 per paycheck into a separate high-yield savings
          account starts the one- to three-month emergency fund you want
          before training ends.
        </li>
      </ol>

      <h2>What you don't need to do yet</h2>
      <p>
        You don't need a financial advisor. You don't need whole life
        insurance. You don't need to buy a house, open a brokerage
        account, or pick individual stocks. You don't need to study the
        tax code. All of that can wait. Some of it forever.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
