import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

const faq = [
  {
    question: 'Do medical residents need disability insurance?',
    answer: 'Yes, if you depend on your income or anyone depends on you. Your future earnings as a physician are worth several million dollars, and residency is the cheapest time to insure them.',
  },
  {
    question: 'What is own-occupation disability insurance?',
    answer: 'A policy that pays if you can no longer work in your specific specialty — even if you could work in some other job. This is what physicians want.',
  },
]

export default function Insurance() {
  const c = chapterByPath('/insurance')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} faq={faq} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        Buy an own-occupation disability policy during residency. Buy level term
        life if someone depends on your income. Skip everything else.
      </p>

      <h2>Disability insurance</h2>
      <p>
        Your ability to earn a physician's salary is worth several million
        dollars over a career. It is also your most fragile asset — most
        long-term disabilities come from illness, not accidents, and
        healthcare workers are not immune.
      </p>
      <p>
        <strong>Buy during residency, not as an attending.</strong> Rates are
        set by your age and health when you sign the policy, and residents
        qualify for 20–40% discounts through group programs. A typical
        resident premium is $150–$350 per month, locked in for life if you
        pick a non-cancelable, guaranteed-renewable policy.
      </p>

      <h3>What to insist on</h3>
      <ul>
        <li>
          <strong>Non-cancelable and guaranteed renewable.</strong> The
          insurer cannot raise your premium or cancel the policy as long as
          you pay.
        </li>
        <li>
          <strong>True own-occupation.</strong> Pays if you cannot work in
          your specific specialty, even if you earn income doing something
          else. A surgeon with a hand tremor should still get paid.
        </li>
        <li>
          <strong>Partial / residual disability rider.</strong> Pays a
          proportional benefit if you can still work but at reduced capacity.
        </li>
        <li>
          <strong>Cost-of-living adjustment (COLA) rider.</strong> Your
          monthly benefit rises with inflation while you are on claim.
        </li>
        <li>
          <strong>Future Increase Option (FIO).</strong> Lets you raise your
          coverage later — at attending income — without new medical
          underwriting.
        </li>
      </ul>

      <h3>How to shop</h3>
      <p>
        Do not call each carrier yourself. Email an independent
        disability-insurance broker and ask for quotes from two or three of
        the physician carriers (Guardian, MassMutual, Principal, The
        Standard, Ameritas). The broker is paid by the carrier; quotes are
        free.
      </p>

      <h2>Life insurance</h2>
      <p>
        Life insurance exists to replace your income for people who depend on
        it. If you are single with no dependents, you probably don't need it
        yet. If you have a spouse or child, you do.
      </p>
      <p>
        Buy a 20- or 30-year <strong>level term</strong> policy for an amount
        roughly ten times your expected attending income. A healthy 30-year-
        old resident can get $500,000 or $1,000,000 of coverage for about
        $25–$40 per month.
      </p>
      <p>
        <strong>Skip whole life, universal life, and "indexed" life.</strong>
        {' '}They cost ten to twenty times more than term, bundle an
        underperforming investment, and pay enormous commissions to the agent
        who sells them. Residents are a favorite target for these pitches —
        if an advisor leads with permanent insurance, find a different one.
      </p>

      <p className="source">
        Disability-incidence statistics: Social Security Administration.
        Premium ranges are illustrative and vary by specialty, state, age,
        gender, and health.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
