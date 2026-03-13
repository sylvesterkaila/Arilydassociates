'use client'

import { useState } from 'react'
import jsPDF from 'jspdf'
import html2canvas from 'html2canvas'

type TabKey = 'loan' | 'npv' | 'irr' | 'breakEven' | 'vat' | 'paye'

const currencyFormatter = new Intl.NumberFormat('en-KE', {
  style: 'currency',
  currency: 'KES',
  maximumFractionDigits: 2,
})

const payeSlabs = [
  { limit: 12298, rate: 0.1 },
  { limit: 23885, rate: 0.15 },
  { limit: 35472, rate: 0.2 },
  { limit: 47059, rate: 0.25 },
  { limit: Infinity, rate: 0.3 }
]

function formatCurrency(value: number) {
  if (Number.isNaN(value) || !Number.isFinite(value)) return '-'
  return currencyFormatter.format(value)
}

function calculatePAYE(gross: number) {
  let remaining = gross
  let tax = 0

  for (let idx = 0; idx < payeSlabs.length; idx++) {
    const slab = payeSlabs[idx]
    const prevLimit = idx === 0 ? 0 : payeSlabs[idx - 1].limit
    const taxable = Math.max(0, Math.min(slab.limit - prevLimit, remaining))

    if (taxable > 0) {
      tax += taxable * slab.rate
      remaining -= taxable
    }

    if (remaining <= 0) break
  }

  return tax
}

function estimateNHIF(gross: number) {
  if (gross <= 5999) return 150
  if (gross <= 7999) return 300
  if (gross <= 11999) return 400
  if (gross <= 14999) return 500
  if (gross <= 19999) return 600
  if (gross <= 24999) return 750
  if (gross <= 29999) return 850
  if (gross <= 34999) return 900
  if (gross <= 39999) return 950
  if (gross <= 44999) return 1000
  if (gross <= 49999) return 1100
  if (gross <= 59999) return 1200
  if (gross <= 69999) return 1300
  if (gross <= 79999) return 1400
  if (gross <= 89999) return 1500
  if (gross <= 99999) return 1600
  return 1700
}

function computeIRR(cashflows: number[]) {
  if (cashflows.length < 2) return NaN

  let rate = 0.1
  for (let i = 0; i < 100; i++) {
    const npv = cashflows.reduce((acc, cf, idx) => acc + cf / Math.pow(1 + rate, idx), 0)
    const derivative = cashflows.reduce((acc, cf, idx) => {
      if (idx === 0) return acc
      return acc - (idx * cf) / Math.pow(1 + rate, idx + 1)
    }, 0)

    if (Math.abs(derivative) < 1e-9) break

    const nextRate = rate - npv / derivative
    if (!Number.isFinite(nextRate) || nextRate <= -0.99) break

    if (Math.abs(nextRate - rate) < 1e-9) {
      rate = nextRate
      break
    }

    rate = nextRate
  }

  return rate * 100
}

export default function FinanceCalculators() {
  const [activeTab, setActiveTab] = useState<TabKey>('loan')
  const [darkMode, setDarkMode] = useState(false)

  // Loan Calculator
  const [loanAmount, setLoanAmount] = useState('')
  const [interestRate, setInterestRate] = useState('')
  const [loanPeriod, setLoanPeriod] = useState('')
  const [paymentFrequency, setPaymentFrequency] = useState<'Monthly' | 'Quarterly' | 'Annually'>('Monthly')
  const [loanResult, setLoanResult] = useState({ monthly: 0, total: 0, interest: 0 })

  // NPV Calculator
  const [npvInitial, setNpvInitial] = useState('')
  const [npvDiscount, setNpvDiscount] = useState('')
  const [cashFlows, setCashFlows] = useState<number[]>([0, 0, 0, 0])
  const [npvResult, setNpvResult] = useState({ npv: 0, decision: '' })

  // IRR Calculator
  const [irrInitial, setIrrInitial] = useState('')
  const [irrCashFlows, setIrrCashFlows] = useState<number[]>([0, 0, 0, 0])
  const [irrResult, setIrrResult] = useState<number | null>(null)

  // Break-even
  const [fixedCost, setFixedCost] = useState('')
  const [sellingPrice, setSellingPrice] = useState('')
  const [variableCost, setVariableCost] = useState('')
  const [breakEvenResult, setBreakEvenResult] = useState({ units: 0, revenue: 0 })

  // VAT
  const [vatAmount, setVatAmount] = useState('')
  const [vatMode, setVatMode] = useState<'add' | 'remove'>('add')
  const [vatResult, setVatResult] = useState({ vat: 0, total: 0 })

  // PAYE
  const [grossSalary, setGrossSalary] = useState('')
  const [payeResult, setPayeResult] = useState({ paye: 0, nhif: 0, nssf: 0, net: 0 })

  const isDark = darkMode

  const theme = isDark ? 'bg-slate-900 text-slate-100' : 'bg-white text-slate-800'
  const card = isDark ? 'bg-slate-800 border-slate-700' : 'bg-white border-slate-200'

  const addFlow = (setFn: React.Dispatch<React.SetStateAction<number[]>>) =>
    setFn((prev) => [...prev, 0])

  const removeFlow = (setFn: React.Dispatch<React.SetStateAction<number[]>>, index: number) =>
    setFn((prev) => prev.filter((_, i) => i !== index))

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text)
      alert('Result copied to clipboard!')
    } catch {
      alert('Copy failed. Please try again.')
    }
  }

  const generatePdf = async () => {
    const panel = document.getElementById('finance-calculator-panel')
    if (!panel) {
      alert('Unable to find calculator content to export.')
      return
    }

    try {
      const canvas = await html2canvas(panel, { scale: 2 })
      const imgData = canvas.toDataURL('image/png')
      const pdf = new jsPDF('p', 'mm', 'a4')
      const pdfWidth = pdf.internal.pageSize.getWidth()
      const pdfHeight = (canvas.height * pdfWidth) / canvas.width

      pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight)
      pdf.save('finance-calculator-results.pdf')
    } catch (error) {
      console.error(error)
      alert('PDF export failed. Please try again.')
    }
  }

  const handleLoanCalculate = () => {
    const principal = Number(loanAmount)
    const rate = Number(interestRate) / 100
    const years = Number(loanPeriod)
    const paymentMap = { Monthly: 12, Quarterly: 4, Annually: 1 }
    const periods = paymentMap[paymentFrequency]

    if (principal <= 0 || rate <= 0 || years <= 0) {
      alert('Please enter valid loan details')
      return
    }

    const n = years * periods
    const i = rate / periods
    const payment = i === 0 ? principal / n : (principal * i) / (1 - Math.pow(1 + i, -n))
    const total = payment * n

    setLoanResult({
      monthly: payment,
      total,
      interest: total - principal,
    })
  }

  const handleNpvCalculate = () => {
    const initial = Number(npvInitial)
    const discount = Number(npvDiscount) / 100
    if (initial <= 0 || Number.isNaN(discount) || discount < 0) {
      alert('Please enter initial investment and discount rate')
      return
    }

    const npv = cashFlows.reduce((acc, cf, idx) => acc + cf / Math.pow(1 + discount, idx + 1), -initial)
    setNpvResult({ npv, decision: npv >= 0 ? 'Profitable' : 'Not Profitable' })
  }

  const handleIrrCalculate = () => {
    const initial = Number(irrInitial)
    if (initial <= 0) {
      alert('Please enter initial investment amount')
      return
    }

    const flows = [-initial, ...irrCashFlows]
    const irr = computeIRR(flows)
    setIrrResult(Number.isFinite(irr) ? irr : NaN)
  }

  const handleBreakEvenCalculate = () => {
    const fixed = Number(fixedCost)
    const price = Number(sellingPrice)
    const variable = Number(variableCost)
    if (fixed < 0 || price <= 0 || variable < 0 || price <= variable) {
      alert('Please use valid break-even values (price must be > variable cost)')
      return
    }

    const units = fixed / (price - variable)
    setBreakEvenResult({ units, revenue: units * price })
  }

  const handleVatCalculate = () => {
    const amount = Number(vatAmount)
    if (amount <= 0) {
      alert('Enter a positive amount for VAT calculations')
      return
    }

    if (vatMode === 'add') {
      const vat = amount * 0.16
      setVatResult({ vat, total: amount + vat })
    } else {
      const base = amount / 1.16
      const vat = amount - base
      setVatResult({ vat, total: amount })
    }
  }

  const handlePayeCalculate = () => {
    const gross = Number(grossSalary)
    if (gross <= 0) {
      alert('Enter a valid gross salary amount')
      return
    }

    const paye = calculatePAYE(gross)
    const nhif = estimateNHIF(gross)
    const nssf = Math.min(2000, gross * 0.06)
    const net = gross - paye - nhif - nssf
    setPayeResult({ paye, nhif, nssf, net })
  }

  const tabContent = {
      loan: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Loan Amount (KES)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={loanAmount}
                onChange={(e) => setLoanAmount(e.target.value)}
                title="Enter the total loan amount"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300 bg-transparent"
                placeholder="e.g. 1,000,000"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Interest Rate (%)</span>
              <input
                type="number"
                step="any"
                min="0"
                value={interestRate}
                onChange={(e) => setInterestRate(e.target.value)}
                title="Annual interest rate"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300 bg-transparent"
                placeholder="e.g. 13"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Loan Period (Years)</span>
              <input
                type="number"
                min="1"
                value={loanPeriod}
                onChange={(e) => setLoanPeriod(e.target.value)}
                title="Duration in years"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300 bg-transparent"
                placeholder="e.g. 5"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Payment Frequency</span>
              <select
                value={paymentFrequency}
                onChange={(e) => setPaymentFrequency(e.target.value as 'Monthly' | 'Quarterly' | 'Annually')}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300 bg-transparent"
                title="Choose payment schedule"
              >
                <option>Monthly</option>
                <option>Quarterly</option>
                <option>Annually</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={handleLoanCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setLoanAmount('')
                setInterestRate('')
                setLoanPeriod('')
                setLoanResult({ monthly: 0, total: 0, interest: 0 })
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <h4 className="font-semibold mb-2">Result</h4>
            <p>Payment frequency: {paymentFrequency}</p>
            <p>Monthly payment: {formatCurrency(loanResult.monthly)}</p>
            <p>Total payment: {formatCurrency(loanResult.total)}</p>
            <p>Total interest: {formatCurrency(loanResult.interest)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => copyToClipboard(
                `Loan result: monthly ${formatCurrency(loanResult.monthly)}, total ${formatCurrency(loanResult.total)}, interest ${formatCurrency(loanResult.interest)}`
              )} className="btn-outline px-4 py-1">Copy Result</button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      ),

      npv: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Initial Investment (KES)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={npvInitial}
                onChange={(e) => setNpvInitial(e.target.value)}
                title="Initial cash outflow"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
                placeholder="1000000"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Discount Rate (%)</span>
              <input
                type="number"
                min="0"
                step="any"
                value={npvDiscount}
                onChange={(e) => setNpvDiscount(e.target.value)}
                title="Annual discount rate"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
                placeholder="10"
              />
            </label>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Cash Flows (Yearly)</h4>
            {cashFlows.map((flow, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <label className="text-sm">Year {idx + 1}</label>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={flow}
                  onChange={(e) =>
                    setCashFlows((prev) => prev.map((val, i) => (i === idx ? Number(e.target.value) : val)))
                  }
                  className="p-2 rounded-lg border border-slate-300 w-full"
                />
                <button
                  className="btn-secondary px-3 py-1"
                  onClick={() => removeFlow(setCashFlows, idx)}
                  title="Remove cash flow"
                >
                  −
                </button>
              </div>
            ))}
            <button className="btn-primary px-4 py-2" onClick={() => addFlow(setCashFlows)}>
              Add Cash Flow
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={handleNpvCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setNpvInitial('')
                setNpvDiscount('')
                setCashFlows([0, 0, 0, 0])
                setNpvResult({ npv: 0, decision: '' })
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <p>NPV: {formatCurrency(npvResult.npv)}</p>
            <p>Decision: <strong>{npvResult.decision}</strong></p>
            <div className="mt-3 flex gap-2">
              <button
                onClick={() => copyToClipboard(`NPV: ${formatCurrency(npvResult.npv)} - ${npvResult.decision}`)}
                className="btn-outline px-4 py-1"
              >
                Copy Result
              </button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      ),

      irr: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Initial Investment (KES)</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={irrInitial}
                onChange={(e) => setIrrInitial(e.target.value)}
                title="Cash outflow at t=0"
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
                placeholder="e.g. 800000"
              />
            </label>
          </div>

          <div className="space-y-2">
            <h4 className="font-medium">Cash Flows per Period</h4>
            {irrCashFlows.map((flow, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <label className="text-sm">Period {idx + 1}</label>
                <input
                  type="number"
                  step="0.01"
                  min="0"
                  value={flow}
                  onChange={(e) =>
                    setIrrCashFlows((prev) => prev.map((val, i) => (i === idx ? Number(e.target.value) : val)))
                  }
                  className="p-2 rounded-lg border border-slate-300 w-full"
                />
                <button
                  className="btn-secondary px-3 py-1"
                  onClick={() => removeFlow(setIrrCashFlows, idx)}
                  title="Remove period"
                >
                  −
                </button>
              </div>
            ))}
            <button className="btn-primary px-4 py-2" onClick={() => addFlow(setIrrCashFlows)}>
              Add Period
            </button>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={handleIrrCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setIrrInitial('')
                setIrrCashFlows([0, 0, 0, 0])
                setIrrResult(null)
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <p>IRR: {irrResult === null ? '-' : Number.isNaN(irrResult) ? 'Invalid' : `${irrResult.toFixed(2)} %`}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => copyToClipboard(`IRR: ${irrResult === null ? '-' : `${irrResult.toFixed(2)}%`}`)} className="btn-outline px-4 py-1">Copy Result</button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      ),

      breakEven: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Fixed Costs (KES)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={fixedCost}
                onChange={(e) => setFixedCost(e.target.value)}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Selling Price per Unit (KES)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={sellingPrice}
                onChange={(e) => setSellingPrice(e.target.value)}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Variable Cost per Unit (KES)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={variableCost}
                onChange={(e) => setVariableCost(e.target.value)}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
              />
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={handleBreakEvenCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setFixedCost('')
                setSellingPrice('')
                setVariableCost('')
                setBreakEvenResult({ units: 0, revenue: 0 })
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <p>Break-Even Units: {breakEvenResult.units.toFixed(2)}</p>
            <p>Break-Even Revenue: {formatCurrency(breakEvenResult.revenue)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => copyToClipboard(`Break-even: units ${breakEvenResult.units.toFixed(2)}, revenue ${formatCurrency(breakEvenResult.revenue)}`)} className="btn-outline px-4 py-1">Copy Result</button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      ),

      vat: (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block">
              <span className="text-sm font-medium">Amount (KES)</span>
              <input
                type="number"
                step="0.01"
                min="0"
                value={vatAmount}
                onChange={(e) => setVatAmount(e.target.value)}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
              />
            </label>
            <label className="block">
              <span className="text-sm font-medium">Mode</span>
              <select
                value={vatMode}
                onChange={(e) => setVatMode(e.target.value as 'add' | 'remove')}
                className="mt-1 p-2 w-full rounded-lg border border-slate-300"
              >
                <option value="add">Add VAT (16%)</option>
                <option value="remove">Remove VAT (16%)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-3">
            <button onClick={handleVatCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setVatAmount('')
                setVatResult({ vat: 0, total: 0 })
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <p>VAT Amount: {formatCurrency(vatResult.vat)}</p>
            <p>Total Amount: {formatCurrency(vatResult.total)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => copyToClipboard(`VAT: ${formatCurrency(vatResult.vat)}, Total: ${formatCurrency(vatResult.total)}`)} className="btn-outline px-4 py-1">Copy Result</button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      ),

      paye: (
        <div className="space-y-6">
          <label className="block">
            <span className="text-sm font-medium">Gross Salary (KES)</span>
            <input
              type="number"
              step="0.01"
              min="0"
              value={grossSalary}
              onChange={(e) => setGrossSalary(e.target.value)}
              className="mt-1 p-2 w-full rounded-lg border border-slate-300"
            />
          </label>

          <div className="flex flex-wrap gap-3">
            <button onClick={handlePayeCalculate} className="btn-primary px-5 py-2">Calculate</button>
            <button
              onClick={() => {
                setGrossSalary('')
                setPayeResult({ paye: 0, nhif: 0, nssf: 0, net: 0 })
              }}
              className="btn-secondary px-5 py-2"
            >
              Reset
            </button>
          </div>

          <div className="p-4 border rounded-lg shadow-sm bg-slate-50 dark:bg-slate-900">
            <p>PAYE: {formatCurrency(payeResult.paye)}</p>
            <p>NHIF: {formatCurrency(payeResult.nhif)}</p>
            <p>NSSF: {formatCurrency(payeResult.nssf)}</p>
            <p>Net Salary: {formatCurrency(payeResult.net)}</p>
            <div className="mt-3 flex gap-2">
              <button onClick={() => copyToClipboard(`PAYE: ${formatCurrency(payeResult.paye)}, NHIF: ${formatCurrency(payeResult.nhif)}, NSSF: ${formatCurrency(payeResult.nssf)}, Net: ${formatCurrency(payeResult.net)}`)} className="btn-outline px-4 py-1">Copy Result</button>
              <button onClick={generatePdf} className="btn-outline px-4 py-1">Export to PDF</button>
            </div>
          </div>
        </div>
      )
    }[activeTab]

  return (
    <section className={`${theme} py-14 transition-colors duration-300`}>
      <div className="container-max-width px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Finance Calculator Dashboard</h2>
            <p className="text-sm text-secondary-500">All tools in one place for fast decision-making</p>
          </div>
          <button
            className="btn-secondary px-4 py-2"
            onClick={() => setDarkMode((prev) => !prev)}
          >
            {darkMode ? 'Light Mode' : 'Dark Mode'}
          </button>
        </div>

        <div className={`rounded-xl border p-4 shadow-lg ${card}`}>
          <div className="flex flex-wrap gap-2 mb-5">
            {[
              { key: 'loan', label: 'Loan Calculator', icon: '💰' },
              { key: 'npv', label: 'NPV Calculator', icon: '📈' },
              { key: 'irr', label: 'IRR Calculator', icon: '📊' },
              { key: 'breakEven', label: 'Break-Even', icon: '⚖️' },
              { key: 'vat', label: 'VAT (Kenya)', icon: '💵' },
              { key: 'paye', label: 'PAYE (Kenya)', icon: '🏦' }
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as TabKey)}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition ${activeTab === tab.key ? 'bg-blue-600 text-white' : 'bg-white dark:bg-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 dark:hover:bg-slate-600'}`}
              >
                <span className="mr-2">{tab.icon}</span>
                {tab.label}
              </button>
            ))}
          </div>

          <div id="finance-calculator-panel" className={`rounded-lg border p-5 ${card}`}>
            {tabContent}
          </div>
        </div>
      </div>
    </section>
  )
}
