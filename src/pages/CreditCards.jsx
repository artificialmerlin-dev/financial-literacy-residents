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
        A tool for building credit and earning travel rewards — if and only if
        you pay the statement balance in full every month.
      </p>

      <h2>The only rule</h2>
      <p>
        Credit-card interest rates are typically 20–29%. No amount of points
        or cashback justifies carrying a balance. If you can't commit to
        paying in full, use a debit card. Everything below assumes you can.
      </p>

      <h2>How points work</h2>
      <p>
        Rewards are a percentage of your spending returned as points. You can
        redeem them for cash back, book travel through a card issuer's
        portal, or transfer them to airline and hotel loyalty programs —
        where they are usually worth more. The transfer partners are where
        the real value is.
      </p>

      <h2>The Chase trifecta</h2>
      <p>
        Three Chase cards together cover most spending categories while
        keeping annual fees low:
      </p>
      <ul>
        <li>
          <strong>Chase Sapphire Preferred</strong> ($95/year). The anchor
          card. Earns 3× on dining, 2× on travel, and unlocks transfers to
          airline and hotel partners.
        </li>
        <li>
          <strong>Chase Freedom Unlimited</strong> ($0/year). 1.5× on
          everything, 3× on dining and drugstores. Your everyday card.
        </li>
        <li>
          <strong>Chase Freedom Flex</strong> ($0/year). 5× on rotating
          quarterly categories, 3× on dining. Remember to activate each
          quarter.
        </li>
      </ul>
      <p>
        Points earned on the no-fee cards become transferable once you move
        them to the Sapphire card.
      </p>

      <h2>Transfer partners</h2>
      <p>
        Chase Ultimate Rewards points transfer to a dozen airline and hotel
        programs. A few that matter for residents:
      </p>
      <ul>
        <li>
          <strong>United MileagePlus</strong> — 1:1 transfer. Saver-level
          economy awards to Europe run roughly{' '}
          <strong>30,000–40,000 miles each way</strong>, depending on dates.
        </li>
        <li>
          <strong>World of Hyatt</strong> — in 2026 Chase changed the
          Sapphire Preferred's Hyatt transfer ratio to{' '}
          <strong>4:3</strong> (4 Chase points become 3 Hyatt points).
          Sapphire Reserve remains 1:1. At Hyatt, Category 1–4 properties
          run 5,000–15,000 points per night.
        </li>
        <li>
          <strong>Southwest, British Airways, Air France/KLM, Air Canada
          Aeroplan</strong> — 1:1 transfers.
        </li>
      </ul>

      <h2>A realistic example</h2>
      <p>
        You open a Chase Sapphire Preferred, hit the welcome bonus
        (historically around 60,000–75,000 points for a few thousand dollars
        of spend in the first three months), and want to use it on a trip to
        Europe.
      </p>
      <p>
        Transfer 60,000–80,000 Ultimate Rewards points to United and book a
        round-trip saver-economy award. The example here covers{' '}
        <strong>the round-trip flight only</strong> — hotels at Hyatt
        transfer rates now take meaningfully more points than they used to,
        so budget the hotel separately or pay cash for it.
      </p>
      <p>
        Out of pocket: the $95 annual fee, taxes on the award flight
        (typically $50–$150), and whatever you choose to spend on lodging.
        That's a flight that would cost $800–$1,200 in cash, paid for
        entirely with a sign-up bonus.
      </p>

      <h2>How to actually book</h2>
      <ul>
        <li>
          <a href="https://www.united.com/en/us/book-flight/united-award-travel" target="_blank" rel="noopener noreferrer">United award search</a>{' '}
          — toggle "miles" and use the month-view calendar to find
          saver-level dates.
        </li>
        <li>
          <a href="https://www.hyatt.com/en-US/search" target="_blank" rel="noopener noreferrer">Hyatt award search</a>{' '}
          — toggle "Use Points" to see per-night award pricing.
        </li>
      </ul>

      <p className="source">
        Transfer ratios, earn rates, and sign-up bonuses change — verify
        current terms on Chase's partner page before transferring any points.
      </p>

      <Pager path={c.path} />
    </article>
  )
}
