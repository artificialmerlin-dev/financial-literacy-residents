import { useState } from 'react'

function formatCurrency(num) {
  return '$' + Math.round(num).toLocaleString()
}

export default function FICalculator() {
  const [income, setIncome] = useState(55000)
  const [expenses, setExpenses] = useState(45000)
  const [saved, setSaved] = useState(0)
  const [realReturn, setRealReturn] = useState(4)
  const [accountType, setAccountType] = useState('tax-advantaged')

  const annualSavings = income - expenses
  const savingsRate = income > 0 && annualSavings > 0
    ? Math.round((annualSavings / income) * 100)
    : 0
  const fiNumber = expenses * 25
  const alreadyFI = saved >= fiNumber && fiNumber > 0

  const taxDrag = accountType === 'taxable' ? 0.15 : 0
  const effectiveReturn = realReturn * (1 - taxDrag)

  let yearsDisplay
  if (annualSavings <= 0) {
    yearsDisplay = 'N/A'
  } else if (alreadyFI) {
    yearsDisplay = null
  } else {
    const fiTarget = fiNumber - saved
    const r = effectiveReturn / 100
    if (r === 0) {
      yearsDisplay = (fiTarget / annualSavings).toFixed(1)
    } else {
      const years = Math.log((fiTarget * r / annualSavings) + 1) / Math.log(1 + r)
      yearsDisplay = years > 0 ? years.toFixed(1) : '0.0'
    }
  }

  const handleNumber = (setter) => (e) => {
    const val = e.target.value
    if (val === '') { setter(0); return }
    const num = parseInt(val.replace(/[^0-9]/g, ''), 10)
    if (!isNaN(num)) setter(num)
  }

  return (
    <div className="calc">
      <div className="calc-inputs">
        <div className="calc-input">
          <label htmlFor="fi-income">Annual income (after taxes)</label>
          <input id="fi-income" type="text" value={income || ''} onChange={handleNumber(setIncome)} inputMode="numeric" />
        </div>
        <div className="calc-input">
          <label htmlFor="fi-expenses">Annual expenses</label>
          <input id="fi-expenses" type="text" value={expenses || ''} onChange={handleNumber(setExpenses)} inputMode="numeric" />
        </div>
        <div className="calc-input">
          <label htmlFor="fi-saved">Already saved</label>
          <input id="fi-saved" type="text" value={saved || ''} onChange={handleNumber(setSaved)} inputMode="numeric" />
        </div>
      </div>

      <div className="calc-inputs-2col" style={{ marginTop: '0.5rem' }}>
        <div className="calc-input">
          <label htmlFor="fi-account-type">Account type</label>
          <select id="fi-account-type" value={accountType} onChange={(e) => setAccountType(e.target.value)}>
            <option value="tax-advantaged">Roth / 403(b) / IRA — tax-advantaged</option>
            <option value="taxable">Taxable brokerage account</option>
          </select>
        </div>
      </div>

      <div className="calc-slider">
        <label>Expected real return (inflation-adjusted): {realReturn}%</label>
        <input
          type="range"
          min="1"
          max="10"
          step="0.5"
          value={realReturn}
          onChange={(e) => setRealReturn(parseFloat(e.target.value))}
          aria-label="Expected real return percentage"
          aria-valuenow={realReturn}
          aria-valuemin={1}
          aria-valuemax={10}
        />
      </div>

      <div className="calc-results">
        <div>
          <div className="calc-result-value">{savingsRate}%</div>
          <div className="calc-result-label">Savings rate</div>
        </div>
        <div>
          <div className="calc-result-value">{formatCurrency(fiNumber)}</div>
          <div className="calc-result-label">FI number (25× expenses)</div>
        </div>
        <div>
          <div className="calc-result-value">{alreadyFI ? '0' : yearsDisplay}</div>
          <div className="calc-result-label">{alreadyFI ? 'Already FI at this spending' : 'Approximate years to FI'}</div>
        </div>
      </div>

      <div className="calc-notes">
        <p>Income should be net of all taxes — your actual take-home pay.</p>
        <p>FI number = annual expenses × 25, where the 25× rule is the inverse of the 4% safe withdrawal rate (Trinity Study, 1998). For 40+ year horizons, 3–3.5% is more conservative.</p>
        <p>Real return means after inflation. If the market returns 7% and inflation is 3%, your real return is about 4%. Using real returns means the FI number and years are in today's dollars.</p>
        {accountType === 'taxable' && (
          <p>Taxable accounts incur about 15% annual tax drag on gains (dividends and capital gains distributions). The actual impact varies by fund and your bracket.</p>
        )}
      </div>
    </div>
  )
}
