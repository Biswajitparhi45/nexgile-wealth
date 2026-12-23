import { useState } from 'react'
import FormInput from '../../components/forms/FormInput'
import DashboardCard from '../../components/common/DashboardCard'
import ChartCard from '../../components/charts/ChartCard'
import { TrendChart } from '../../components/charts/Charts'
import { inr } from '../../utils/format'

const fields = [['age', 'Current age'], ['retire', 'Retirement age'], ['savings', 'Current savings (₹)'], ['monthly', 'Monthly contribution (₹)'], ['rate', 'Expected yearly return (%)'], ['goal', 'Retirement goal (₹)']]

export default function Calculator() {
  const [f, setF] = useState({ age: 25, retire: 60, savings: 200000, monthly: 10000, rate: 10, goal: 30000000 })
  const [age, retire, savings, monthly, rate, goal] = fields.map(([k]) => Number(f[k]))
  const valid = age >= 18 && retire > age && retire <= 80 && savings >= 0 && monthly >= 0 && rate >= 0 && rate <= 20 && goal > 0

  // Month-by-month compounding, contribution added at the end of each month
  const data = []
  let total = savings
  if (valid) {
    for (let year = 1; year <= retire - age; year++) {
      for (let m = 0; m < 12; m++) total = total * (1 + rate / 1200) + monthly
      data.push({ label: age + year, value: Math.round(total) })
    }
  }
  const ready = Math.min(100, Math.round((total / goal) * 100))

  return (
    <>
      <h1 className="h3">Retirement readiness and calculator</h1>
      <div className="panel mb-3"><div className="row g-2">
        {fields.map(([k, label]) => <div className="col-sm-4" key={k}><FormInput label={label} type="number" value={f[k]} onChange={(v) => setF({ ...f, [k]: v })} /></div>)}
      </div></div>
      {!valid ? <div className="alert alert-warning">Check the inputs: age 18 or more, retirement age above it and at most 80, return 0 to 20%, and a goal above zero.</div> : (
        <>
          <div className="row g-3 mb-3">
            <DashboardCard label="Estimated savings" value={inr(total)} note={`At age ${retire}`} />
            <DashboardCard label="You put in" value={inr(savings + monthly * 12 * (retire - age))} />
            <DashboardCard label="Readiness" value={`${ready}%`} note="Of your goal" />
          </div>
          <div className="row g-3">
            <ChartCard title="Projected growth" className="col-12 col-xl-8"><TrendChart data={data} /></ChartCard>
            <ChartCard title="Recommendations" className="col-12 col-xl-4">
              <ul>
                <li>{ready < 100 ? 'You are short of your goal. Try raising the monthly contribution.' : 'You are on course for this goal. Review it yearly.'}</li>
                <li>{retire - age > 15 ? 'A long horizon can usually absorb more equity risk.' : 'With less time left, review how much is in volatile assets.'}</li>
                <li>Keep six months of expenses outside retirement savings.</li>
              </ul>
              <small className="text-secondary">Estimate only. Returns are not guaranteed and inflation is not included.</small>
            </ChartCard>
          </div>
        </>
      )}
    </>
  )
}
