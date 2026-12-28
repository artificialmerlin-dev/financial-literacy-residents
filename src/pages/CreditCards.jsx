import PageSEO from '../components/PageSEO'
import Pager from '../components/Pager'
import { chapterByPath } from '../chapters'

export default function CreditCards() {
  const c = chapterByPath('/credit-cards')
  return (
    <article className="page">
      <PageSEO title={c.meta.title} description={c.meta.description} path={c.path} />
      <h1>{c.title}</h1>
      <p className="subtitle">
        A tool for building credit and earning travel rewards, if and
        only if you pay the statement balance in full every month.
      </p>

      <h2>The only rule</h2>
      <p>
        Credit-card interest rates are usually 20 to 29%. No amount of
        points or cashback makes up for carrying a balance. If you can't
        commit to paying in full every month, use a debit card. Everything
        below assumes you can.
      </p>

      <h2>How points work</h2>
      <p>
        Rewards are a percentage of your spending returned as points.
        You can redeem them for cash back, book travel through a card
        issuer's portal, or transfer them to airline and hotel loyalty
        programs. Transfers are usually worth the most. That's where
        this actually gets interesting.
      </p>

      <h2>The Chase trifecta</h2>
      <p>
        Three Chase cards together cover most spending categories while
        keeping annual fees low:
      </p>
      <ul>
        <li>
          <strong>Chase Sapphire Preferred</strong> ($95/year). The
          anchor card. Earns 3x on dining, 2x on travel, and unlocks
          transfers to airline and hotel partners.
        </li>
        <li>
          <strong>Chase Freedom Unlimited</strong> ($0/year). 1.5x on
          everything, 3x on dining and drugstores. Your everyday card.
        </li>
        <li>
          <strong>Chase Freedom Flex</strong> ($0/year). 5x on rotating
          quarterly categories, 3x on dining. You have to activate the
          bonus categories each quarter.
        </li>
      </ul>
      <p>
        Points earned on the no-fee cards become transferable once you
        move them to the Sapphire card.
      </p>

      <h2>Transfer partners</h2>
      <p>
        Chase Ultimate Rewards points transfer to about a dozen airline
        and hotel programs. A few that matter for residents:
      </p>
      <ul>
        <li>
          <strong>United MileagePlus.</strong> 1:1 transfer. Saver-level
          economy awards to Europe run roughly{' '}
          <strong>30,000 to 40,000 miles each way</strong>, depending
          on dates.
        </li>
        <li>
          <strong>World of Hyatt.</strong> In 2026 Chase changed the
          Sapphire Preferred's Hyatt transfer ratio to{' '}
          <strong>4:3</strong>. So 4 Chase points become 3 Hyatt points.
          Sapphire Reserve is still 1:1. Hyatt Category 1 to 4
          properties run 5,000 to 15,000 points per night.
        </li>
        <li>
          <strong>Southwest, British Airways, Air France/KLM, Air Canada
          Aeroplan.</strong> 1:1 transfers.
        </li>
      </ul>

      <h2>A realistic example</h2>
      <p>
        You open a Chase Sapphire Preferred, hit the welcome bonus
        (historically about 60,000 to 75,000 points for a few thousand
        dollars of spend in the first three months), and want to use it
        on a trip to Europe.
      </p>
      <p>
        Transfer 60,000 to 80,000 Ultimate Rewards points to United and
        book a round-trip saver-economy award. The example here covers{' '}
        <strong>the round-trip flight only</strong>. Hyatt transfers now
        take noticeably more points than they used to, so budget the
        hotel separately or pay cash for it.
      </p>
      <p>
        Out of pocket: the $95 annual fee, taxes on the award flight
        (usually $50 to $150), and whatever you spend on lodging. The
        flight itself would cost $800 to $1,200 in cash, paid for with
        a sign-up bonus.
      </p>

      <h2>How to actually book</h2>
      <ul>
        <li>
          <a href="https://www.united.com/en/us/book-flight/united-award-travel" target="_blank" rel="noopener noreferrer">United award search</a>.
          Toggle "miles" and use the month-view calendar to find
          saver-level dates.
        </li>
        <li>
          <a href="https://www.hyatt.com/en-US/search" target="_blank" rel="noopener noreferrer">Hyatt award search</a>.
          Toggle "Use Points" to see per-night award pricing.
        </li>
      </ul>

      <p className="source">
        Transfer ratios, earn rates, and sign-up bonuses change. Check
        current terms on Chase's partner page before you transfer any
        points.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
