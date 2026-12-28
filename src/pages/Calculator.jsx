import FICalculator from '../components/FICalculator'
import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'What is the 25x rule?',
    answer: 'If your portfolio is 25 times your annual expenses, you can plausibly withdraw 4% a year, adjusted for inflation, without running out. $100,000 of annual expenses means a $2.5 million target.',
  },
  {
    question: 'What is the 4% rule?',
    answer: 'A rule of thumb from the Trinity Study: historically, a 4% initial withdrawal rate adjusted for inflation each year has sustained a stock-and-bond portfolio over 30 years. For 40–50 year horizons, 3–3.5% is safer.',
  },
]

export default function Calculator() {
  const c = chapterByPath('/calculator')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        Financial independence is about one number: your savings rate.
      </p>

      <FICalculator />

      <h2>Three scenarios</h2>
      <ul>
        <li>
          <strong>Resident.</strong> $55K after-tax income, $45K expenses, $0
          saved, 4% real return → 18% savings rate, $1.13M FI number, about
          43 years to FI.
        </li>
        <li>
          <strong>New attending.</strong> $275K after-tax, $120K expenses,
          $50K saved, 4% real return → 56% savings rate, $3M FI number,
          about 14 years to FI.
        </li>
        <li>
          <strong>"Live like a resident" attending.</strong> $275K
          after-tax, $55K expenses, $50K saved, 4% real return → 80%
          savings rate, $1.38M FI number, about 5–6 years to FI.
        </li>
      </ul>
      <p>
        The last scenario is the single most powerful lever in physician
        finance. Keeping expenses at resident levels for 3–5 years after
        training — while take-home income jumps 4–6× — compresses decades of
        saving into a few years.
      </p>

      <h2>The 25× rule</h2>
      <p>
        Financial independence is commonly defined as 25 times your annual
        expenses. A resident spending $50,000 a year reaches FI at
        $1,250,000. An attending spending $150,000 a year reaches FI at
        $3,750,000. Controlling expenses lowers the target and raises the
        savings rate at the same time.
      </p>

      <h2>The 4% rule</h2>
      <p>
        The 4% withdrawal rate comes from the Trinity Study (Cooley, Hubbard,
        and Walz, 1998). It modeled historical U.S. returns and found that a
        4% initial withdrawal, adjusted for inflation each year, usually
        sustained a portfolio over 30 years. Physicians who retire early
        should plan for 3–3.5% instead, which raises the target to 28–33×
        annual expenses.
      </p>

      <p className="source">
        Trinity Study: Cooley, Hubbard &amp; Walz, "Retirement Savings:
        Choosing a Withdrawal Rate That Is Sustainable," AAII Journal, 1998.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
