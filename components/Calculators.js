'use client';
import { useState } from 'react';
import { money } from '@/lib/format';

// Canadian fixed-rate mortgages compound semi-annually.
function monthlyPayment(principal, annualRatePct, years) {
  if (principal <= 0) return 0;
  const r = Math.pow(1 + annualRatePct / 100 / 2, 1 / 6) - 1;
  const n = years * 12;
  return r === 0 ? principal / n : (principal * r) / (1 - Math.pow(1 + r, -n));
}
function principalFor(payment, annualRatePct, years) {
  const r = Math.pow(1 + annualRatePct / 100 / 2, 1 / 6) - 1;
  const n = years * 12;
  return r === 0 ? payment * n : (payment * (1 - Math.pow(1 + r, -n))) / r;
}

function bracketTax(price, brackets) {
  let tax = 0;
  let prev = 0;
  for (const [limit, rate] of brackets) {
    if (price > prev) tax += (Math.min(price, limit) - prev) * rate;
    prev = limit;
  }
  return tax;
}
const ONTARIO = [[55000, 0.005], [250000, 0.01], [400000, 0.015], [2000000, 0.02], [Infinity, 0.025]];
const TORONTO = [[55000, 0.005], [250000, 0.01], [400000, 0.015], [2000000, 0.02], [3000000, 0.025], [4000000, 0.035], [5000000, 0.045], [10000000, 0.055], [20000000, 0.065], [Infinity, 0.075]];

export function minDownPayment(price) {
  if (price >= 1500000) return price * 0.2;
  if (price <= 500000) return price * 0.05;
  return 25000 + (price - 500000) * 0.1;
}
function cmhcRate(downPct) {
  if (downPct >= 20) return 0;
  if (downPct >= 15) return 0.028;
  if (downPct >= 10) return 0.031;
  return 0.04;
}

function Num({ label, value, onChange, step = 1000, suffix }) {
  const id = label.replace(/\W+/g, '-').toLowerCase();
  return (
    <div>
      <label htmlFor={id} className="label">{label}{suffix ? ` (${suffix})` : ''}</label>
      <input id={id} type="number" inputMode="decimal" min="0" step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="input" />
    </div>
  );
}
function Result({ rows }) {
  return (
    <dl className="divide-y divide-ink/10 rounded-lg bg-soft p-6">
      {rows.map(([k, v, big]) => (
        <div key={k} className="flex items-baseline justify-between gap-4 py-2">
          <dt className="text-sm text-muted">{k}</dt>
          <dd className={big ? 'text-2xl font-bold text-brand' : 'font-semibold'}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}
const Layout = ({ inputs, result }) => (
  <div className="grid gap-8 lg:grid-cols-2">
    <div className="grid content-start gap-4 sm:grid-cols-2">{inputs}</div>
    <div>{result}<p className="mt-3 text-xs text-muted">Estimate only. Not financial advice. Confirm with your lender and lawyer.</p></div>
  </div>
);

function Mortgage() {
  const [price, setPrice] = useState(900000);
  const [down, setDown] = useState(180000);
  const [rate, setRate] = useState(4.5);
  const [years, setYears] = useState(25);
  const pct = price ? (down / price) * 100 : 0;
  const insured = pct < 20;
  const base = Math.max(price - down, 0);
  const premium = insured ? base * cmhcRate(pct) : 0;
  const loan = base + premium;
  const pay = monthlyPayment(loan, rate, years);
  return (
    <Layout
      inputs={<>
        <Num label="Home price" value={price} onChange={setPrice} />
        <Num label="Down payment" value={down} onChange={setDown} />
        <Num label="Interest rate" suffix="%" step={0.05} value={rate} onChange={setRate} />
        <Num label="Amortization" suffix="years" step={1} value={years} onChange={setYears} />
      </>}
      result={<Result rows={[
        ['Monthly payment', money(pay), true],
        ['Down payment', `${money(down)} (${pct.toFixed(1)}%)`],
        ['Minimum down payment', money(minDownPayment(price))],
        ['CMHC insurance added', money(premium)],
        ['Total mortgage', money(loan)],
        ['Total interest over amortization', money(pay * years * 12 - loan)],
      ]} />}
    />
  );
}

function LandTransfer() {
  const [price, setPrice] = useState(900000);
  const [toronto, setToronto] = useState(false);
  const [first, setFirst] = useState(false);
  const ont = bracketTax(price, ONTARIO);
  const ontRebate = first ? Math.min(ont, 4000) : 0;
  const tor = toronto ? bracketTax(price, TORONTO) : 0;
  const torRebate = toronto && first ? Math.min(tor, 4475) : 0;
  const total = ont - ontRebate + tor - torRebate;
  return (
    <Layout
      inputs={<>
        <div className="sm:col-span-2"><Num label="Purchase price" value={price} onChange={setPrice} /></div>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={toronto} onChange={(e) => setToronto(e.target.checked)} className="accent-brand" /> Property is in the City of Toronto</label>
        <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={first} onChange={(e) => setFirst(e.target.checked)} className="accent-brand" /> First-time home buyer</label>
      </>}
      result={<Result rows={[
        ['Total land transfer tax', money(total), true],
        ['Ontario tax', money(ont)],
        ['Ontario first-time rebate', `− ${money(ontRebate)}`],
        ['Toronto municipal tax', money(tor)],
        ['Toronto first-time rebate', `− ${money(torRebate)}`],
      ]} />}
    />
  );
}

function Cmhc() {
  const [price, setPrice] = useState(700000);
  const [down, setDown] = useState(70000);
  const pct = price ? (down / price) * 100 : 0;
  const min = minDownPayment(price);
  const base = Math.max(price - down, 0);
  const prem = base * cmhcRate(pct);
  return (
    <Layout
      inputs={<>
        <Num label="Home price" value={price} onChange={setPrice} />
        <Num label="Down payment" value={down} onChange={setDown} />
      </>}
      result={<Result rows={[
        ['CMHC premium', down < min ? 'Down payment too low' : money(prem), true],
        ['Down payment', `${pct.toFixed(1)}%`],
        ['Premium rate', `${(cmhcRate(pct) * 100).toFixed(2)}%`],
        ['Minimum down payment', money(min)],
        ['Mortgage incl. premium', money(base + prem)],
      ]} />}
    />
  );
}

function Affordability() {
  const [income, setIncome] = useState(150000);
  const [debts, setDebts] = useState(500);
  const [tax, setTax] = useState(5000);
  const [heat, setHeat] = useState(150);
  const [down, setDown] = useState(100000);
  const [rate, setRate] = useState(4.5);
  const qual = Math.max(rate + 2, 5.25); // federal stress test
  const monthly = income / 12;
  const housing = tax / 12 + heat;
  const maxPay = Math.max(0, Math.min(monthly * 0.39 - housing, monthly * 0.44 - housing - debts));
  const maxLoan = principalFor(maxPay, qual, 25);
  const maxPrice = maxLoan + down;
  return (
    <Layout
      inputs={<>
        <Num label="Household income per year" value={income} onChange={setIncome} />
        <Num label="Down payment" value={down} onChange={setDown} />
        <Num label="Other debt payments per month" step={50} value={debts} onChange={setDebts} />
        <Num label="Property tax per year" step={100} value={tax} onChange={setTax} />
        <Num label="Heating per month" step={10} value={heat} onChange={setHeat} />
        <Num label="Interest rate" suffix="%" step={0.05} value={rate} onChange={setRate} />
      </>}
      result={<Result rows={[
        ['You may afford up to', money(maxPrice), true],
        ['Maximum mortgage', money(maxLoan)],
        ['Qualifying (stress test) rate', `${qual.toFixed(2)}%`],
        ['Monthly payment at your rate', money(monthlyPayment(maxLoan, rate, 25))],
      ]} />}
    />
  );
}

const MAP = { mortgage: Mortgage, ltt: LandTransfer, cmhc: Cmhc, mac: Affordability };
export default function Calculator({ kind }) {
  const C = MAP[kind];
  return <C />;
}
