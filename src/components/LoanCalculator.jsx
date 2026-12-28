import { useState, useMemo } from 'react'

// 2026 Federal Poverty Guidelines (48 contiguous states)
const FPL_BASE = 15960
const FPL_PER_PERSON = 5680

const SPECIALTIES = [
  { label: 'Select a specialty (optional)', salary: 0 },
  { label: 'Family Medicine — $260K', salary: 260000 },
  { label: 'Internal Medicine — $300K', salary: 300000 },
  { label: 'Pediatrics — $260K', salary: 260000 },
  { label: 'Psychiatry — $310K', salary: 310000 },
  { label: 'Emergency Medicine — $370K', salary: 370000 },
  { label: 'Radiology — $470K', salary: 470000 },
  { label: 'Anesthesiology — $440K', salary: 440000 },
  { label: 'General Surgery — $430K', salary: 430000 },
  { label: 'Orthopedic Surgery — $600K', salary: 600000 },
  { label: 'Cardiology — $560K', salary: 560000 },
  { label: 'Dermatology — $470K', salary: 470000 },
  { label: 'Gastroenterology — $500K', salary: 500000 },
  { label: 'Ophthalmology — $390K', salary: 390000 },
  { label: 'Urology — $490K', salary: 490000 },
  { label: 'OB/GYN — $340K', salary: 340000 },
  { label: 'Neurology — $330K', salary: 330000 },
  { label: 'Pathology — $340K', salary: 340000 },
  { label: 'PM&R — $320K', salary: 320000 },
]

function fpl(householdSize) {
  return FPL_BASE + FPL_PER_PERSON * Math.max(householdSize - 1, 0)
}

function formatCurrency(num) {
  if (num < 0) return '$0'
  if (num >= 1e6) return '$' + (num / 1e6).toFixed(2) + 'M'
  return '$' + Math.round(num).toLocaleString()
}

function formatCurrencyShort(num) {
  if (num >= 1e6) return '$' + (num / 1e6).toFixed(1) + 'M'
  if (num >= 1e3) return '$' + Math.round(num / 1e3) + 'K'
  return '$' + Math.round(num)
}

// Standard 10-year amortized payment (used as the IDR payment cap)
function standardTenYearPayment(balance, annualRatePct) {
  const r = annualRatePct / 100 / 12
  const n = 120
  if (r === 0) return balance / n
  return (balance * r * Math.pow(1 + r, n)) / (Math.pow(1 + r, n) - 1)
}

function payeFormula(agi, householdSize) {
  const discretionary = Math.max(agi - fpl(householdSize) * 1.5, 0)
  return (discretionary * 0.10) / 12
}

/**
 * Simulate monthly with:
 *  - interest accrues on principal only (unpaid interest does NOT compound
 *    while the borrower is on an IDR plan)
 *  - IDR payment is capped at the 10-year standard payment
 *  - payments cover accrued interest first, then principal
 */
function simulatePath({
  principal, annualRatePct, months, residentMonthlyPayment,
  attendingMonthlyPayment, trainingMonths, capAtStandard,
}) {
  const monthlyRate = annualRatePct / 100 / 12
  const standardCap = capAtStandard
    ? standardTenYearPayment(principal, annualRatePct)
    : Infinity

  let p = principal        // principal (never grows: no capitalization)
  let unpaidInterest = 0
  let totalPaid = 0
  const yearlyData = [{ year: 0, cumulative: 0, balance: p }]

  for (let m = 0; m < months && p > 0.01; m++) {
    const monthlyInterest = p * monthlyRate
    unpaidInterest += monthlyInterest
    const basePayment = m < trainingMonths ? residentMonthlyPayment : attendingMonthlyPayment
    const payment = Math.min(basePayment, standardCap)
    const applied = Math.min(payment, unpaidInterest + p)
    if (applied >= unpaidInterest) {
      const toPrincipal = applied - unpaidInterest
      p = Math.max(p - toPrincipal, 0)
      unpaidInterest = 0
    } else {
      unpaidInterest -= applied
    }
    totalPaid += applied
    if ((m + 1) % 12 === 0) {
      yearlyData.push({ year: yearlyData.length, cumulative: totalPaid, balance: Math.max(p, 0) })
    }
  }

  const remaining = Math.max(p + unpaidInterest, 0)
  const monthsUsed = Math.min(months, yearlyData.length === 0 ? 0 : yearlyData[yearlyData.length - 1].year * 12)
  return { totalPaid, remaining, yearlyData, monthsUsed, principalRemaining: p }
}

function simulatePSLF(args) {
  const residentPayment = payeFormula(args.residentAGI, args.householdSize)
  const attendingPayment = payeFormula(args.attendingAGI, args.householdSize)
  const totalMonthsNeeded = Math.max(120 - args.paymentsAlreadyMade, 0)
  const trainingMonths = Math.min(args.yearsTraining * 12, totalMonthsNeeded)

  const sim = simulatePath({
    principal: args.balance,
    annualRatePct: args.rate,
    months: totalMonthsNeeded,
    residentMonthlyPayment: residentPayment,
    attendingMonthlyPayment: attendingPayment,
    trainingMonths,
    capAtStandard: true,
  })

  const forgiven = sim.principalRemaining  // tax-free under PSLF
  const totalYears = (args.paymentsAlreadyMade + totalMonthsNeeded) / 12

  return {
    totalPaid: sim.totalPaid,
    forgiven,
    taxOnForgiveness: 0,
    totalCost: sim.totalPaid,
    monthlyDuringResidency: Math.min(residentPayment, standardTenYearPayment(args.balance, args.rate)),
    monthlyAsAttending: Math.min(attendingPayment, standardTenYearPayment(args.balance, args.rate)),
    yearsToComplete: totalYears,
    yearlyData: sim.yearlyData,
  }
}

function simulateRefinance(args) {
  const trainingMonths = args.yearsTraining * 12
  const originalMonthlyRate = args.rate / 100 / 12
  const residentPayment = Math.min(
    payeFormula(args.residentAGI, args.householdSize),
    standardTenYearPayment(args.balance, args.rate),
  )

  // During training: stay on federal IDR (no interest capitalization)
  let p = args.balance
  let unpaidInt = 0
  let totalPaid = 0
  const yearlyData = [{ year: 0, cumulative: 0, balance: p }]

  for (let m = 0; m < trainingMonths && p > 0.01; m++) {
    unpaidInt += p * originalMonthlyRate
    const payment = Math.min(residentPayment, unpaidInt + p)
    if (payment >= unpaidInt) {
      p = Math.max(p - (payment - unpaidInt), 0)
      unpaidInt = 0
    } else {
      unpaidInt -= payment
    }
    totalPaid += payment
    if ((m + 1) % 12 === 0) {
      yearlyData.push({ year: yearlyData.length, cumulative: totalPaid, balance: Math.max(p, 0) })
    }
  }

  // At refinance: unpaid interest capitalizes into the new private loan
  p = p + unpaidInt
  unpaidInt = 0

  const refiMonthlyRate = args.refiRate / 100 / 12
  const aggressive = (args.attendingSalary * 0.20) / 12
  let attendingMonths = 0
  const maxMonths = 360
  while (p > 0.01 && attendingMonths < maxMonths) {
    const interest = p * refiMonthlyRate
    const payment = Math.min(aggressive, interest + p)
    const toPrincipal = payment - interest
    p = Math.max(p - toPrincipal, 0)
    totalPaid += payment
    attendingMonths++
    if (attendingMonths % 12 === 0) {
      yearlyData.push({ year: yearlyData.length, cumulative: totalPaid, balance: Math.max(p, 0) })
    }
  }
  if (attendingMonths % 12 !== 0) {
    yearlyData.push({ year: yearlyData.length, cumulative: totalPaid, balance: Math.max(p, 0) })
  }

  return {
    totalPaid,
    forgiven: 0,
    taxOnForgiveness: 0,
    totalCost: totalPaid,
    monthlyDuringResidency: residentPayment,
    monthlyAsAttending: aggressive,
    yearsToComplete: args.yearsTraining + attendingMonths / 12,
    yearlyData,
  }
}

function simulateIDRForgiveness(args) {
  // PAYE forgiveness at 20 years. If balance pays off before then, show that.
  const residentPayment = payeFormula(args.residentAGI, args.householdSize)
  const attendingPayment = payeFormula(args.attendingAGI, args.householdSize)
  const totalMonths = 20 * 12 - args.paymentsAlreadyMade
  const trainingMonths = Math.min(args.yearsTraining * 12, totalMonths)

  const sim = simulatePath({
    principal: args.balance,
    annualRatePct: args.rate,
    months: totalMonths,
    residentMonthlyPayment: residentPayment,
    attendingMonthlyPayment: attendingPayment,
    trainingMonths,
    capAtStandard: true,
  })

  const forgiven = sim.principalRemaining
  const taxBomb = forgiven * (args.marginalTaxRate / 100)
  // If the loan hits zero before year 20, show the actual payoff year; otherwise forgiveness at 20.
  let effectiveYears = 20
  for (let i = 1; i < sim.yearlyData.length; i++) {
    if (sim.yearlyData[i].balance === 0 && sim.yearlyData[i - 1].balance > 0) {
      effectiveYears = i
      break
    }
  }

  return {
    totalPaid: sim.totalPaid,
    forgiven,
    taxOnForgiveness: taxBomb,
    totalCost: sim.totalPaid + taxBomb,
    monthlyDuringResidency: Math.min(residentPayment, standardTenYearPayment(args.balance, args.rate)),
    monthlyAsAttending: Math.min(attendingPayment, standardTenYearPayment(args.balance, args.rate)),
    yearsToComplete: effectiveYears,
    yearlyData: sim.yearlyData,
  }
}

function CostChart({ pslf, refi, idr, maxYears }) {
  const W = 680, H = 280, PAD = { top: 20, right: 20, bottom: 40, left: 70 }
  const plotW = W - PAD.left - PAD.right
  const plotH = H - PAD.top - PAD.bottom

  const yearsCap = Math.max(5, Math.min(30, maxYears))
  const clip = (arr) => arr.slice(0, yearsCap + 1)
  const pslfC = clip(pslf), refiC = clip(refi), idrC = clip(idr)
  const allVals = [...pslfC, ...refiC, ...idrC].map((d) => d.cumulative)
  const maxVal = Math.max(...allVals, 1)

  const x = (yr) => PAD.left + (yr / yearsCap) * plotW
  const y = (val) => PAD.top + plotH - (val / maxVal) * plotH
  const pathD = (data) => data.map((d, i) =>
    `${i === 0 ? 'M' : 'L'}${x(d.year).toFixed(1)},${y(d.cumulative).toFixed(1)}`
  ).join(' ')
  const yTicks = [0, maxVal * 0.25, maxVal * 0.5, maxVal * 0.75, maxVal]

  return (
    <div style={{ overflowX: 'auto', margin: '1.25rem 0' }}>
      <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', maxWidth: W }}>
        {yTicks.map((v, i) => (
          <g key={i}>
            <line x1={PAD.left} y1={y(v)} x2={W - PAD.right} y2={y(v)} stroke="#E5E5E5" strokeWidth="1" />
            <text x={PAD.left - 8} y={y(v) + 4} textAnchor="end" fontSize="11" fill="#777">
              {formatCurrencyShort(v)}
            </text>
          </g>
        ))}
        {Array.from({ length: Math.floor(yearsCap / 5) + 1 }, (_, i) => i * 5).map((yr) => (
          <text key={yr} x={x(yr)} y={H - 8} textAnchor="middle" fontSize="11" fill="#777">
            {yr}y
          </text>
        ))}
        <path d={pathD(pslfC)} fill="none" stroke="#0047AB" strokeWidth="2.5" />
        <path d={pathD(refiC)} fill="none" stroke="#111111" strokeWidth="2.5" />
        <path d={pathD(idrC)} fill="none" stroke="#777777" strokeWidth="2.5" strokeDasharray="6,3" />
        <g transform={`translate(${PAD.left + 10}, ${PAD.top + 10})`}>
          <line x1="0" y1="0" x2="20" y2="0" stroke="#0047AB" strokeWidth="2.5" />
          <text x="26" y="4" fontSize="11" fill="#111">PSLF</text>
          <line x1="0" y1="16" x2="20" y2="16" stroke="#111111" strokeWidth="2.5" />
          <text x="26" y="20" fontSize="11" fill="#111">Refinance</text>
          <line x1="0" y1="32" x2="20" y2="32" stroke="#777777" strokeWidth="2.5" strokeDasharray="6,3" />
          <text x="26" y="36" fontSize="11" fill="#111">IDR forgiveness</text>
        </g>
        <line x1={PAD.left} y1={PAD.top} x2={PAD.left} y2={H - PAD.bottom} stroke="#CCC" />
        <line x1={PAD.left} y1={H - PAD.bottom} x2={W - PAD.right} y2={H - PAD.bottom} stroke="#CCC" />
      </svg>
    </div>
  )
}

export default function LoanCalculator() {
  const [loanBalance, setLoanBalance] = useState(250000)
  const [interestRate, setInterestRate] = useState(6.5)
  const [filingStatus, setFilingStatus] = useState('single')
  const [spouseIncome, setSpouseIncome] = useState(0)
  const [residentSalary, setResidentSalary] = useState(65000)
  const [attendingSalary, setAttendingSalary] = useState(350000)
  const [yearsTraining, setYearsTraining] = useState(4)
  const [employer, setEmployer] = useState('yes')
  const [paymentsAlreadyMade, setPaymentsAlreadyMade] = useState(0)
  const [householdSize, setHouseholdSize] = useState(1)
  const [refiRate, setRefiRate] = useState(5.0)
  const [marginalTaxRate, setMarginalTaxRate] = useState(35)

  const handleNumber = (setter) => (e) => {
    const val = e.target.value
    if (val === '') { setter(0); return }
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10)
    if (!isNaN(num)) setter(num)
  }
  const handleRate = (setter) => (e) => {
    const val = e.target.value
    if (val === '') { setter(0); return }
    const num = parseFloat(val)
    if (!isNaN(num)) setter(num)
  }
  const handleSpecialty = (e) => {
    const salary = SPECIALTIES[e.target.selectedIndex]?.salary
    if (salary > 0) setAttendingSalary(salary)
  }

  const results = useMemo(() => {
    const residentAGI = filingStatus === 'mfs' ? residentSalary : residentSalary + (filingStatus === 'single' ? 0 : spouseIncome)
    const attendingAGI = filingStatus === 'mfs' ? attendingSalary : attendingSalary + (filingStatus === 'single' ? 0 : spouseIncome)
    const common = {
      balance: loanBalance,
      rate: interestRate,
      residentAGI,
      attendingAGI,
      yearsTraining,
      householdSize,
      paymentsAlreadyMade,
    }
    const pslf = simulatePSLF(common)
    const refi = simulateRefinance({ ...common, refiRate, attendingSalary })
    const idr = simulateIDRForgiveness({ ...common, marginalTaxRate })

    const costs = [
      { path: 'pslf', cost: pslf.totalCost, label: 'PSLF' },
      { path: 'refi', cost: refi.totalCost, label: 'Refinance + aggressive payoff' },
      { path: 'idr', cost: idr.totalCost, label: 'IDR forgiveness' },
    ].sort((a, b) => a.cost - b.cost)

    let recommended, reason
    if (employer === 'no') {
      recommended = refi.totalCost < idr.totalCost ? 'refi' : 'idr'
      reason = 'PSLF requires a qualifying nonprofit employer. '
      reason += recommended === 'refi'
        ? `Refinancing and aggressive repayment totals ${formatCurrency(refi.totalCost)} — ${formatCurrency(idr.totalCost - refi.totalCost)} less than IDR forgiveness.`
        : `IDR forgiveness totals ${formatCurrency(idr.totalCost)} (including ${formatCurrency(idr.taxOnForgiveness)} tax on forgiveness), less than aggressive refinanced repayment at ${formatCurrency(refi.totalCost)}.`
    } else if (employer === 'unsure') {
      recommended = costs[0].path
      reason = `If you end up at a qualifying employer, ${costs[0].label} is the lowest-cost path at ${formatCurrency(costs[0].cost)}. Stay on IDR until you decide — do not refinance.`
    } else {
      recommended = costs[0].path
      if (recommended === 'pslf') {
        reason = `PSLF is the lowest-cost path at ${formatCurrency(pslf.totalCost)}. You pay ${formatCurrency(pslf.totalPaid)} over ${pslf.yearsToComplete.toFixed(1)} years; ${formatCurrency(pslf.forgiven)} is forgiven tax-free.`
      } else if (recommended === 'refi') {
        reason = `Even with PSLF available, aggressive refinanced repayment is cheaper at ${formatCurrency(refi.totalCost)}. This happens when the balance is low relative to attending income.`
      } else {
        reason = `IDR forgiveness is the lowest-cost path at ${formatCurrency(idr.totalCost)} (including the tax on forgiveness).`
      }
    }

    let mfsNote = null
    if (filingStatus === 'mfj' && spouseIncome > 0) {
      const mfsPslf = simulatePSLF({ ...common, residentAGI: residentSalary, attendingAGI: attendingSalary })
      const savings = pslf.totalPaid - mfsPslf.totalPaid
      if (savings > 5000) {
        mfsNote = `Filing separately could save about ${formatCurrency(savings)} in loan payments over the PSLF period by excluding your spouse's income from the IDR calculation. MFS also means losing the student loan interest deduction and some credits. Run the numbers with a tax professional.`
      }
    }

    return { pslf, refi, idr, recommended, reason, mfsNote }
  }, [loanBalance, interestRate, residentSalary, attendingSalary, yearsTraining,
      householdSize, filingStatus, spouseIncome, paymentsAlreadyMade, refiRate,
      marginalTaxRate, employer])

  const { pslf, refi, idr, recommended, reason, mfsNote } = results
  const debtToIncome = attendingSalary > 0 ? (loanBalance / attendingSalary).toFixed(1) : '—'
  const recLabel = { pslf: 'PSLF', refi: 'Refinance + aggressive payoff', idr: 'IDR forgiveness' }[recommended]

  return (
    <div className="calc">
      <h2>PSLF vs refinance vs IDR forgiveness</h2>
      <p style={{ color: 'var(--color-secondary)', fontSize: '0.95rem', marginBottom: '1rem' }}>
        Enter your details. Results update as you type.
      </p>

      <div className="calc-inputs-2col">
        <div className="calc-input">
          <label htmlFor="loan-balance">Total federal loan balance</label>
          <input id="loan-balance" type="text" value={loanBalance || ''} onChange={handleNumber(setLoanBalance)} inputMode="numeric" />
        </div>
        <div className="calc-input">
          <label htmlFor="loan-rate">Weighted average interest rate (%)</label>
          <input id="loan-rate" type="number" step="0.1" value={interestRate} onChange={handleRate(setInterestRate)} />
        </div>
        <div className="calc-input">
          <label htmlFor="loan-resident-salary">Current resident salary</label>
          <input id="loan-resident-salary" type="text" value={residentSalary || ''} onChange={handleNumber(setResidentSalary)} inputMode="numeric" />
        </div>
        <div className="calc-input">
          <label htmlFor="loan-attending-salary">Expected attending salary</label>
          <input id="loan-attending-salary" type="text" value={attendingSalary || ''} onChange={handleNumber(setAttendingSalary)} inputMode="numeric" />
        </div>
        <div className="calc-input">
          <label htmlFor="loan-specialty">Specialty (autofills salary)</label>
          <select id="loan-specialty" onChange={handleSpecialty}>
            {SPECIALTIES.map(({ label }, i) => <option key={i}>{label}</option>)}
          </select>
        </div>
        <div className="calc-input">
          <label htmlFor="loan-years">Years of training remaining</label>
          <select id="loan-years" value={yearsTraining} onChange={(e) => setYearsTraining(parseInt(e.target.value, 10))}>
            {[1, 2, 3, 4, 5, 6, 7].map((y) => <option key={y} value={y}>{y} {y === 1 ? 'year' : 'years'}</option>)}
          </select>
        </div>
        <div className="calc-input">
          <label htmlFor="loan-filing">Filing status</label>
          <select id="loan-filing" value={filingStatus} onChange={(e) => setFilingStatus(e.target.value)}>
            <option value="single">Single</option>
            <option value="mfj">Married filing jointly</option>
            <option value="mfs">Married filing separately</option>
          </select>
        </div>
        {filingStatus !== 'single' && (
          <div className="calc-input">
            <label htmlFor="loan-spouse">Spouse income</label>
            <input id="loan-spouse" type="text" value={spouseIncome || ''} onChange={handleNumber(setSpouseIncome)} inputMode="numeric" />
          </div>
        )}
        <div className="calc-input">
          <label htmlFor="loan-household">Household size</label>
          <select id="loan-household" value={householdSize} onChange={(e) => setHouseholdSize(parseInt(e.target.value, 10))}>
            {[1, 2, 3, 4, 5, 6].map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
        <div className="calc-input">
          <label htmlFor="loan-payments">Qualifying PSLF payments already made</label>
          <select id="loan-payments" value={paymentsAlreadyMade} onChange={(e) => setPaymentsAlreadyMade(parseInt(e.target.value, 10))}>
            {Array.from({ length: 13 }, (_, i) => i * 12).map((n) => (
              <option key={n} value={n}>{n} ({(n / 12).toFixed(0)} {n === 12 ? 'year' : 'years'})</option>
            ))}
          </select>
        </div>
      </div>

      <fieldset style={{ border: 'none', padding: 0, margin: '1rem 0 1.25rem' }}>
        <legend style={{ fontSize: '0.9rem', color: 'var(--color-secondary)', marginBottom: '0.35rem' }}>
          Will you work at a qualifying 501(c)(3) employer after training?
        </legend>
        {[
          { value: 'yes', label: 'Yes — academic medicine or nonprofit hospital' },
          { value: 'no', label: 'No — private practice or for-profit' },
          { value: 'unsure', label: 'Not sure yet' },
        ].map(({ value, label }) => (
          <label key={value} className="calc-radio">
            <input type="radio" name="employer-type" value={value} checked={employer === value} onChange={(e) => setEmployer(e.target.value)} />
            {label}
          </label>
        ))}
      </fieldset>

      <details>
        <summary>Advanced assumptions (refinance rate, tax rate)</summary>
        <div className="calc-inputs-2col" style={{ marginTop: '0.75rem' }}>
          <div className="calc-input">
            <label htmlFor="loan-refi-rate">Refinance rate (%) — typically 4–6% for physicians</label>
            <input id="loan-refi-rate" type="number" step="0.1" value={refiRate} onChange={handleRate(setRefiRate)} />
          </div>
          <div className="calc-input">
            <label htmlFor="loan-tax-rate">Estimated marginal tax rate at forgiveness (%)</label>
            <input id="loan-tax-rate" type="number" step="1" value={marginalTaxRate} onChange={handleRate(setMarginalTaxRate)} />
          </div>
        </div>
      </details>

      <div className="recommendation">
        <h3>Recommended: {recLabel}</h3>
        <p style={{ fontSize: '0.98rem' }}>{reason}</p>
        {mfsNote && (
          <p style={{ fontSize: '0.9rem', color: 'var(--color-secondary)', marginTop: '0.5rem', marginBottom: 0 }}>
            {mfsNote}
          </p>
        )}
      </div>

      <div className="table-wrap">
        <table>
          <thead>
            <tr>
              <th></th>
              <th style={{ color: employer === 'no' ? 'var(--color-muted)' : undefined }}>PSLF</th>
              <th>Refinance</th>
              <th>IDR forgiveness</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Monthly during residency</td>
              <td>{formatCurrency(pslf.monthlyDuringResidency)}</td>
              <td>{formatCurrency(refi.monthlyDuringResidency)}</td>
              <td>{formatCurrency(idr.monthlyDuringResidency)}</td>
            </tr>
            <tr>
              <td>Monthly as attending</td>
              <td>{formatCurrency(pslf.monthlyAsAttending)}</td>
              <td>{formatCurrency(refi.monthlyAsAttending)}</td>
              <td>{formatCurrency(idr.monthlyAsAttending)}</td>
            </tr>
            <tr>
              <td>Total payments</td>
              <td>{formatCurrency(pslf.totalPaid)}</td>
              <td>{formatCurrency(refi.totalPaid)}</td>
              <td>{formatCurrency(idr.totalPaid)}</td>
            </tr>
            <tr>
              <td>Amount forgiven</td>
              <td>{formatCurrency(pslf.forgiven)}</td>
              <td>$0</td>
              <td>{formatCurrency(idr.forgiven)}</td>
            </tr>
            <tr>
              <td>Tax on forgiveness</td>
              <td>$0 (tax-free)</td>
              <td>N/A</td>
              <td>{formatCurrency(idr.taxOnForgiveness)}</td>
            </tr>
            <tr style={{ fontWeight: 600 }}>
              <td>Total cost</td>
              <td style={{ color: employer === 'no' ? 'var(--color-muted)' : undefined }}>
                {formatCurrency(pslf.totalCost)}{employer === 'no' ? '*' : ''}
              </td>
              <td>{formatCurrency(refi.totalCost)}</td>
              <td>{formatCurrency(idr.totalCost)}</td>
            </tr>
            <tr>
              <td>Timeline</td>
              <td>{pslf.yearsToComplete.toFixed(1)} years</td>
              <td>{refi.yearsToComplete.toFixed(1)} years</td>
              <td>{idr.yearsToComplete} years</td>
            </tr>
          </tbody>
        </table>
      </div>
      {employer === 'no' && (
        <p style={{ fontSize: '0.85rem', color: 'var(--color-muted)', marginTop: '0.25rem' }}>
          *PSLF shown for reference only — requires a qualifying nonprofit employer.
        </p>
      )}

      <p style={{ fontSize: '0.95rem', marginTop: '0.75rem' }}>
        Debt-to-income ratio (balance ÷ attending salary): <strong>{debtToIncome}×</strong>
      </p>

      <h3>Cumulative cost over time</h3>
      <CostChart
        pslf={pslf.yearlyData}
        refi={refi.yearlyData}
        idr={idr.yearlyData}
        maxYears={Math.max(idr.yearsToComplete, Math.ceil(refi.yearsToComplete), 12)}
      />

      <div className="calc-notes">
        <p>
          IDR payments follow the PAYE formula (10% of discretionary income, where discretionary = AGI minus 150% of the federal poverty line for your household size; 2026 FPL for {householdSize}: {formatCurrency(fpl(householdSize))}).
        </p>
        <p>
          <strong>IDR payments are capped</strong> at the 10-year standard payment, so you never pay more on an IDR plan than you would on the standard plan.
        </p>
        <p>
          <strong>Unpaid interest does not capitalize</strong> while you are on an IDR plan (it accrues but is not added to principal). Refinancing to a private loan does capitalize any unpaid interest at the point of refinance.
        </p>
        <p>
          PSLF forgiveness is tax-free (IRC Section 108(f)(1)). IDR forgiveness after 20–25 years is taxable as ordinary income as of 2026 — the ARPA tax-free provision expired.
        </p>
        <p>
          The refinance path assumes IDR payments during training, then refinancing at {refiRate}% and allocating 20% of gross attending salary ({formatCurrency(attendingSalary * 0.20)}/year) to repayment.
        </p>
        <p>
          This calculator uses PAYE (available until July 2028). The RAP plan (July 2026) uses 1–10% of full AGI with forgiveness after 30 years and produces higher payments at physician incomes. If you're already on PAYE, stay on it.
        </p>
        <p>
          The SAVE plan was struck down in March 2026. Months of SAVE forbearance do not count toward PSLF or IDR forgiveness.
        </p>
        <p>
          This is a simplified model. It assumes flat salaries, a single IDR plan throughout, and does not model capitalization events outside refinance or tax benefits of filing status.
        </p>
      </div>
    </div>
  )
}
