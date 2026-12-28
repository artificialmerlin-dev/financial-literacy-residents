export const chapters = [
  {
    path: '/first-month',
    nav: 'First Month',
    title: 'First-Month Checklist',
    desc: 'The handful of steps to take in your first month of residency.',
    meta: {
      title: 'First-Month Financial Checklist for New Residents',
      description: 'A short checklist of financial steps to take in your first month of residency — accounts to open, forms to file, decisions to defer.',
    },
  },
  {
    path: '/loans',
    nav: 'Loans',
    title: 'Student Loans',
    desc: 'PSLF, PAYE, IBR, RAP, and the end of SAVE.',
    meta: {
      title: 'Student Loans for Medical Residents — PSLF, PAYE, IBR, RAP',
      description: 'PSLF, PAYE, IBR, and the new RAP plan explained for residents, plus an interactive calculator comparing PSLF, refinancing, and IDR forgiveness.',
    },
  },
  {
    path: '/accounts',
    nav: 'Accounts',
    title: 'Retirement Accounts',
    desc: 'Roth IRA, 403(b), 457(b), HSA.',
    meta: {
      title: 'Retirement Accounts for Residents — Roth IRA, 403(b), HSA Limits',
      description: 'Priority order and 2026/2027 contribution limits for the accounts a resident should actually use.',
    },
  },
  {
    path: '/investing',
    nav: 'Investing',
    title: 'Investing',
    desc: 'Why index funds beat stock picking, and what to buy.',
    meta: {
      title: 'Investing for Residents — Index Funds, SPIVA, the Buffett Bet',
      description: 'The SPIVA data on active fund performance, the Buffett–Protégé bet, and the small set of index funds a resident actually needs.',
    },
  },
  {
    path: '/insurance',
    nav: 'Insurance',
    title: 'Disability and Life Insurance',
    desc: 'Own-occupation disability, term life, and the policies to skip.',
    meta: {
      title: 'Disability and Life Insurance for Medical Residents',
      description: 'Own-occupation disability insurance, the riders to insist on, term vs whole life, and what to buy before finishing training.',
    },
  },
  {
    path: '/taxes',
    nav: 'Taxes',
    title: 'Taxes',
    desc: 'Brackets, your effective rate as a resident, and the moves that matter.',
    meta: {
      title: 'Taxes for Medical Residents — 2026 & 2027 Brackets and Key Moves',
      description: '2026 and 2027 federal tax brackets, what a $65,000 resident actually owes in federal income tax, and the handful of tax moves that matter during training.',
    },
  },
  {
    path: '/fees',
    nav: 'Advisors',
    title: 'Financial Advisors',
    desc: 'The real cost of a 1% fee and how to hire help without it.',
    meta: {
      title: 'Financial Advisors for Physicians — The Cost of a 1% Fee',
      description: 'What a 1% advisory fee actually costs a physician over a career, the difference between fee-only and fee-based, and a short list of fiduciary directories.',
    },
  },
  {
    path: '/ai',
    nav: 'AI',
    title: 'Will AI Take My Job?',
    desc: 'How AI is actually affecting medicine, by specialty, and what to do about it financially.',
    meta: {
      title: 'Will AI Take a Physician Job? What Residents Should Know',
      description: 'A balanced, cited look at how AI is affecting medicine by specialty in 2026, and the financial moves that hold up whichever way the labor market moves.',
    },
  },
  {
    path: '/calculator',
    nav: 'FI Calculator',
    title: 'Financial Independence Calculator',
    desc: 'Enter your income and expenses, see your savings rate and years to FI.',
    meta: {
      title: 'Financial Independence Calculator for Physicians',
      description: 'Interactive FI calculator — savings rate, 25x FI number, and years to financial independence based on real returns.',
    },
  },
  {
    path: '/credit-cards',
    nav: 'Credit Cards',
    title: 'Credit Cards and Travel Rewards',
    desc: 'The Chase trifecta, transfer partners, and a real example trip.',
    meta: {
      title: 'Credit Cards and Travel Rewards for Residents',
      description: 'The Chase trifecta, how Ultimate Rewards transfers work, and a realistic worked example booking a trip with points.',
    },
  },
  {
    path: '/resources',
    nav: 'Resources',
    title: 'Recommended Reading',
    desc: 'Six sites and four books worth your time.',
    meta: {
      title: 'Recommended Reading for Physician Finance',
      description: 'A short list of the physician finance sites, podcasts, and books worth starting with.',
    },
  },
]

export const NAV_CHAPTERS = [
  '/loans',
  '/accounts',
  '/investing',
  '/taxes',
  '/calculator',
  '/ai',
]

export function chapterByPath(path) {
  return chapters.find((c) => c.path === path)
}

export function prevNext(path) {
  const i = chapters.findIndex((c) => c.path === path)
  if (i < 0) return { prev: null, next: null }
  return {
    prev: i > 0 ? chapters[i - 1] : null,
    next: i < chapters.length - 1 ? chapters[i + 1] : null,
  }
}
