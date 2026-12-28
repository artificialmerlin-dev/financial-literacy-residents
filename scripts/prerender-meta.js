/**
 * Post-build: write per-route index.html files with correct meta tags,
 * so crawlers see the right title/description/OG/canonical without JS.
 */

import { readFileSync, writeFileSync, mkdirSync } from 'fs'
import { dirname, join } from 'path'
import { fileURLToPath } from 'url'

const __dirname = dirname(fileURLToPath(import.meta.url))
const distDir = join(__dirname, '..', 'dist')
const baseUrl = 'https://financial-literacy-residents.vercel.app'

const routes = [
  { path: '/first-month',
    title: 'First-Month Financial Checklist for New Residents',
    description: 'A short checklist of financial steps to take in your first month of residency — accounts to open, forms to file, decisions to defer.' },
  { path: '/loans',
    title: 'Student Loans for Medical Residents — PSLF, PAYE, IBR, RAP',
    description: 'PSLF, PAYE, IBR, and the new RAP plan explained for medical residents, with where to run the real numbers on your own loans.' },
  { path: '/accounts',
    title: 'Retirement Accounts for Residents — Roth IRA, 403(b), HSA Limits',
    description: 'Priority order and 2026/2027 contribution limits for the accounts a resident should actually use.' },
  { path: '/investing',
    title: 'Investing for Residents — Index Funds, SPIVA, the Buffett Bet',
    description: 'The SPIVA data on active fund performance, the Buffett–Protégé bet, and the small set of index funds a resident actually needs.' },
  { path: '/insurance',
    title: 'Disability and Life Insurance for Medical Residents',
    description: 'Own-occupation disability insurance, the riders to insist on, term vs whole life, and what to buy before finishing training.' },
  { path: '/taxes',
    title: 'Taxes for Medical Residents — 2026 & 2027 Brackets and Key Moves',
    description: '2026 and 2027 federal tax brackets, what a $65,000 resident actually owes in federal income tax, and the handful of tax moves that matter during training.' },
  { path: '/fees',
    title: 'Financial Advisors for Physicians — The Cost of a 1% Fee',
    description: 'What a 1% advisory fee actually costs a physician over a career, the difference between fee-only and fee-based, and a short list of fiduciary directories.' },
  { path: '/ai',
    title: 'Will AI Take a Physician Job? What Residents Should Know',
    description: 'A balanced, cited look at how AI is affecting medicine by specialty in 2026, and the financial moves that hold up whichever way the labor market moves.' },
  { path: '/calculator',
    title: 'Financial Independence for Physicians — the 25× and 4% rules',
    description: 'A short explainer of the savings-rate math behind financial independence: the 25× rule, the 4% rule, and three worked scenarios for residents and attendings.' },
  { path: '/credit-cards',
    title: 'Credit Cards and Travel Rewards for Residents',
    description: 'The Chase trifecta, how Ultimate Rewards transfers work, and a realistic worked example booking a trip with points.' },
  { path: '/resources',
    title: 'Recommended Reading for Physician Finance',
    description: 'A short list of the physician finance sites, podcasts, and books worth starting with.' },
]

const baseHtml = readFileSync(join(distDir, 'index.html'), 'utf-8')

for (const route of routes) {
  const url = `${baseUrl}${route.path}`
  let html = baseHtml
    .replace(/<title>[^<]*<\/title>/, `<title>${route.title}</title>`)
    .replace(
      /<meta name="description" content="[^"]*"/,
      `<meta name="description" content="${route.description}"`
    )

  const ogTags = [
    `<meta property="og:title" content="${route.title}" />`,
    `<meta property="og:description" content="${route.description}" />`,
    `<meta property="og:type" content="article" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta name="twitter:card" content="summary" />`,
    `<meta name="twitter:title" content="${route.title}" />`,
    `<meta name="twitter:description" content="${route.description}" />`,
    `<link rel="canonical" href="${url}" />`,
  ].join('\n    ')

  html = html.replace('</head>', `    ${ogTags}\n  </head>`)

  const outDir = join(distDir, route.path.slice(1))
  mkdirSync(outDir, { recursive: true })
  writeFileSync(join(outDir, 'index.html'), html)
}

console.log(`Pre-rendered meta tags for ${routes.length} routes`)
