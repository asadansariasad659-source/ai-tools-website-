'use client'

import { useState } from 'react'
import { ArrowLeftRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { ChoiceGroup, CopyButton, DownloadButton, Field, ResultPanel, SelectField, Stat, downloadText } from '@/components/tools/shared'

const n = (v: number, d = 2) => (Number.isFinite(v) ? v.toLocaleString('en-US', { maximumFractionDigits: d }) : '-')

function ResultActions({ text, filename }: { text: string; filename: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      <CopyButton text={text} />
      <DownloadButton onClick={() => downloadText(text, filename)} />
    </div>
  )
}

function Card({ emoji, title, children }: { emoji: string; title: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-6">
      <div className="flex items-center gap-3">
        <span className="flex size-12 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-2xl shadow-lg shadow-violet-200">{emoji}</span>
        <h2 className="text-lg font-extrabold">{title}</h2>
      </div>
      {children}
    </div>
  )
}

export type Rates = { rates: Record<string, number>; updated: string | null }
const FROM = ['USD', 'EUR', 'GBP', 'AED', 'SAR', 'PKR', 'INR'] as const
const FALLBACK: Record<string, number> = { USD: 1, EUR: 0.86, GBP: 0.75, AED: 3.6725, SAR: 3.75, PKR: 281, INR: 89.5 }

export function CurrencyConverter({ initialRates }: { initialRates?: Rates }) {
  const rates = initialRates?.rates && Object.keys(initialRates.rates).length ? initialRates.rates : FALLBACK
  const [amount, setAmount] = useState(100)
  const [from, setFrom] = useState('USD')
  const [to, setTo] = useState('PKR')
  const rate = (rates[to] ?? 0) / (rates[from] ?? 1)
  const result = amount * rate
  const text = `${n(amount)} ${from} = ${n(result)} ${to} (1 ${from} = ${n(rate, 4)} ${to})`
  return (
    <Card emoji="💱" title="Currency Converter">
      <div className="grid items-end gap-4 sm:grid-cols-[1fr_1fr_auto_1fr]">
        <Field id="amount" label="Amount" type="number" min={0} value={amount} onChange={(e) => setAmount(Number(e.target.value))} />
        <SelectField id="from" label="From" value={from} onChange={setFrom} options={FROM} />
        <Button type="button" variant="outline" size="icon-lg" className="mb-1 size-11 rounded-full border-2 hover:border-violet-400 hover:bg-violet-50 active:scale-90" aria-label="Swap currencies" onClick={() => { setFrom(to); setTo(from) }}>
          <ArrowLeftRight aria-hidden="true" />
        </Button>
        <SelectField id="to" label="To" value={to} onChange={setTo} options={FROM} />
      </div>
      <ResultPanel>
        <Stat label={`${n(amount)} ${from} equals`} value={`${n(result)} ${to}`} highlight />
        <ul className="grid grid-cols-2 gap-2 text-sm sm:grid-cols-3">
          {FROM.filter((c) => c !== from).map((c) => (
            <li key={c} className="rounded-2xl border bg-white px-3 py-2.5 shadow-sm tabular-nums">
              1 {from} = <strong className="text-violet-700">{n((rates[c] ?? 0) / (rates[from] ?? 1), 4)}</strong> {c}
            </li>
          ))}
        </ul>
        <p className="text-xs text-muted-foreground">{initialRates?.updated ? `Live approx rate, updated ${initialRates.updated}.` : 'Approximate rate.'} Banks add their own margin.</p>
        <ResultActions text={text} filename="currency.txt" />
      </ResultPanel>
    </Card>
  )
}

export function ZakatCalculator() {
  const [cash, setCash] = useState(500000)
  const [gold, setGold] = useState(800000)
  const [silver, setSilver] = useState(0)
  const [business, setBusiness] = useState(0)
  const [debts, setDebts] = useState(0)
  const [nisab, setNisab] = useState(180000)
  const net = cash + gold + silver + business - debts
  const due = net >= nisab ? net * 0.025 : 0
  const text = `Net zakatable wealth: ${n(net)}\nNisab: ${n(nisab)}\nZakat due (2.5%): ${n(due)}`
  return (
    <Card emoji="🕌" title="Zakat Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="cash" label="Cash & bank balance" type="number" min={0} value={cash} onChange={(e) => setCash(Number(e.target.value))} />
        <Field id="gold" label="Gold value" type="number" min={0} value={gold} onChange={(e) => setGold(Number(e.target.value))} />
        <Field id="silver" label="Silver value" type="number" min={0} value={silver} onChange={(e) => setSilver(Number(e.target.value))} />
        <Field id="business" label="Business stock / goods" type="number" min={0} value={business} onChange={(e) => setBusiness(Number(e.target.value))} />
        <Field id="debts" label="Debts to pay" type="number" min={0} value={debts} onChange={(e) => setDebts(Number(e.target.value))} />
        <Field id="nisab" label="Nisab value" type="number" min={0} value={nisab} onChange={(e) => setNisab(Number(e.target.value))} />
      </div>
      <ResultPanel>
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label="Net Wealth" value={n(net)} />
          <Stat label="Nisab" value={n(nisab)} />
          <Stat label="Zakat Due (2.5%)" value={n(due)} highlight />
        </div>
        <p className="text-sm text-muted-foreground">{net >= nisab ? '✅ Zakat is due on this wealth.' : '❌ Wealth is below Nisab, no Zakat due.'}</p>
        <ResultActions text={text} filename="zakat.txt" />
      </ResultPanel>
    </Card>
  )
}

export function LoanEmiCalculator() {
  const [principal, setPrincipal] = useState(500000)
  const [rate, setRate] = useState(18)
  const [months, setMonths] = useState(24)
  const r = rate / 1200
  const emi = r > 0 ? (principal * r * Math.pow(1 + r, months)) / (Math.pow(1 + r, months) - 1) : principal / Math.max(1, months)
  const total = emi * months
  const interest = total - principal
  const text = `Loan: ${n(principal)}\nRate: ${rate}% yearly\nMonths: ${months}\nMonthly EMI: ${n(emi)}\nTotal Interest: ${n(interest)}\nTotal Payment: ${n(total)}`
  return (
    <Card emoji="🏦" title="Loan EMI Calculator">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="principal" label="Loan amount" type="number" min={0} value={principal} onChange={(e) => setPrincipal(Number(e.target.value))} />
        <Field id="rate" label="Yearly rate %" type="number" min={0} value={rate} onChange={(e) => setRate(Number(e.target.value))} />
        <Field id="months" label="Months" type="number" min={1} value={months} onChange={(e) => setMonths(Number(e.target.value))} />
      </div>
      <ResultPanel>
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label="Monthly EMI" value={n(emi)} highlight />
          <Stat label="Total Interest" value={n(interest)} />
          <Stat label="Total Payment" value={n(total)} />
        </div>
        <ResultActions text={text} filename="loan.txt" />
      </ResultPanel>
    </Card>
  )
}

export function TipCalculator() {
  const [bill, setBill] = useState(2000)
  const [tip, setTip] = useState(10)
  const [people, setPeople] = useState(2)
  const tipAmt = bill * tip / 100
  const total = bill + tipAmt
  const text = `Bill: ${n(bill)}\nTip ${tip}%: ${n(tipAmt)}\nTotal: ${n(total)}\nPer person: ${n(total / Math.max(1, people))}`
  return (
    <Card emoji="🍽️" title="Tip Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="bill" label="Bill amount" type="number" min={0} value={bill} onChange={(e) => setBill(Number(e.target.value))} />
        <Field id="people" label="Split between" type="number" min={1} value={people} onChange={(e) => setPeople(Number(e.target.value))} />
      </div>
      <div className="flex flex-wrap gap-2">
        {[5, 10, 15, 20].map((p) => (
          <Button key={p} type="button" variant={tip === p ? 'default' : 'outline'} size="lg" className="h-11 rounded-full px-5 font-bold active:scale-95" onClick={() => setTip(p)} aria-pressed={tip === p}>{p}%</Button>
        ))}
      </div>
      <ResultPanel>
        <div className="grid gap-3 sm:grid-cols-3">
          <Stat label="Tip" value={n(tipAmt)} />
          <Stat label="Total" value={n(total)} highlight />
          <Stat label="Per person" value={n(total / Math.max(1, people))} />
        </div>
        <ResultActions text={text} filename="tip.txt" />
      </ResultPanel>
    </Card>
  )
}

export function AgeCalculator() {
  const [dob, setDob] = useState('2000-01-01')
  const birth = dob ? new Date(`${dob}T00:00:00`) : null
  const now = new Date()
  let y = 0, m = 0, d = 0, totalDays = 0
  if (birth && birth <= now) {
    y = now.getFullYear() - birth.getFullYear()
    m = now.getMonth() - birth.getMonth()
    d = now.getDate() - birth.getDate()
    if (d < 0) { m--; d += new Date(now.getFullYear(), now.getMonth(), 0).getDate() }
    if (m < 0) { y--; m += 12 }
    totalDays = Math.floor((now.getTime() - birth.getTime()) / 86400000)
  }
  const text = `Age: ${y} years, ${m} months, ${d} days (${n(totalDays, 0)} days total)`
  return (
    <Card emoji="🎂" title="Age Calculator">
      <Field id="dob" label="Date of birth" type="date" value={dob} max={now.toISOString().slice(0, 10)} onChange={(e) => setDob(e.target.value)} className="sm:max-w-xs" />
      <ResultPanel>
        <div className="grid grid-cols-3 gap-3">
          <Stat label="Years" value={String(y)} highlight />
          <Stat label="Months" value={String(m)} />
          <Stat label="Days" value={String(d)} />
        </div>
        <p className="text-muted-foreground">That is about {n(totalDays, 0)} days or {n(totalDays / 7, 0)} weeks.</p>
        <ResultActions text={text} filename="age.txt" />
      </ResultPanel>
    </Card>
  )
}

export function BmiCalculator() {
  const [height, setHeight] = useState(170)
  const [weight, setWeight] = useState(68)
  const h = height / 100
  const bmi = h > 0 ? weight / (h * h) : 0
  const cat = bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy weight' : bmi < 30 ? 'Overweight' : 'Obese'
  const low = 18.5 * h * h
  const high = 24.9 * h * h
  const text = `BMI: ${n(bmi, 1)} (${cat})\nHealthy weight for ${height} cm: ${n(low, 1)} - ${n(high, 1)} kg`
  const pos = Math.min(100, Math.max(0, ((bmi - 12) / (40 - 12)) * 100))
  return (
    <Card emoji="⚖️" title="BMI Calculator">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="height" label="Height (cm)" type="number" min={50} max={250} value={height} onChange={(e) => setHeight(Number(e.target.value))} />
        <Field id="weight" label="Weight (kg)" type="number" min={2} max={400} value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
      </div>
      <ResultPanel>
        <div className="grid gap-3 sm:grid-cols-2">
          <Stat label="Your BMI" value={n(bmi, 1)} highlight />
          <Stat label="Category" value={cat} />
        </div>
        <div className="relative h-3 rounded-full bg-gradient-to-r from-sky-400 via-green-400 via-yellow-400 to-red-500" aria-hidden="true">
          <span className="absolute -top-1 size-5 -translate-x-1/2 rounded-full border-4 border-white bg-slate-900 shadow" style={{ left: `${pos}%` }} />
        </div>
        <p className="text-muted-foreground">Healthy range is BMI 18.5 - 24.9, which for your height is {n(low, 1)} - {n(high, 1)} kg.</p>
        <ResultActions text={text} filename="bmi.txt" />
      </ResultPanel>
    </Card>
  )
}

const units = {
  Length: { m: 1, km: 1000, cm: 0.01, mm: 0.001, mile: 1609.344, yard: 0.9144, foot: 0.3048, inch: 0.0254 },
  Weight: { kg: 1, g: 0.001, mg: 0.000001, ton: 1000, lb: 0.45359237, oz: 0.0283495, tola: 0.01166 },
  Temperature: { Celsius: 1, Fahrenheit: 1, Kelvin: 1 },
} as const
type Kind = keyof typeof units

function convertTemp(v: number, from: string, to: string) {
  const c = from === 'Celsius' ? v : from === 'Fahrenheit' ? ((v - 32) * 5) / 9 : v - 273.15
  return to === 'Celsius' ? c : to === 'Fahrenheit' ? (c * 9) / 5 + 32 : c + 273.15
}

export function UnitConverter() {
  const [kind, setKind] = useState<Kind>('Length')
  const keys = Object.keys(units[kind])
  const [from, setFrom] = useState(keys[0])
  const [to, setTo] = useState(keys[1])
  const [value, setValue] = useState(1)
  const table = units[kind] as Record<string, number>
  const f = table[from] ? from : keys[0]
  const t = table[to] ? to : keys[1]
  const result = kind === 'Temperature' ? convertTemp(value, f, t) : (value * table[f]) / table[t]
  const text = `${n(value, 6)} ${f} = ${n(result, 6)} ${t}`
  return (
    <Card emoji="📏" title="Unit Converter">
      <ChoiceGroup label="Type" value={kind} onChange={(k) => { setKind(k as Kind); const ks = Object.keys(units[k as Kind]); setFrom(ks[0]); setTo(ks[1]) }} options={Object.keys(units) as Kind[]} />
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id="value" label="Value" type="number" value={value} onChange={(e) => setValue(Number(e.target.value))} />
        <SelectField id="from" label="From" value={f} onChange={setFrom} options={keys} />
        <SelectField id="to" label="To" value={t} onChange={setTo} options={keys} />
      </div>
      <ResultPanel>
        <Stat label={`${n(value, 6)} ${f} equals`} value={`${n(result, 6)} ${t}`} highlight />
        <ResultActions text={text} filename="conversion.txt" />
      </ResultPanel>
    </Card>
  )
}
