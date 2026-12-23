import { useState } from 'react'
import useCollection from '../../hooks/useCollection'
import advisorService from '../../services/advisorService'
import FormInput from '../../components/forms/FormInput'
import DashboardCard from '../../components/common/DashboardCard'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import EmptyState from '../../components/common/EmptyState'
import ChartCard from '../../components/charts/ChartCard'
import { AllocationPie, TrendChart } from '../../components/charts/Charts'
import { useApp } from '../../context/AppContext'
import { inr } from '../../utils/format'

const types = ['Equity', 'Debt', 'Gold']
// [current mix, target mix] in percent, demo values per risk profile
const mix = { Conservative: [[35, 55, 10], [30, 60, 10]], Moderate: [[62, 30, 8], [50, 40, 10]], Aggressive: [[78, 15, 7], [70, 22, 8]] }

export default function Analysis() {
  const { rows, loading } = useCollection(advisorService.clients)
  const [name, setName] = useState('')
  const { notify } = useApp()
  if (loading) return <LoadingSpinner />
  const client = rows.find((c) => c.name === name) || rows[0]
  if (!client) return <EmptyState text="Add a client first." />
  const [now, target] = mix[client.risk] || mix.Moderate
  const value = Number(client.amount)

  return (
    <>
      <h1 className="h3">Portfolio analysis</h1>
      <FormInput label="Client" options={rows.map((c) => c.name)} value={client.name} onChange={setName} />
      <div className="row g-3 mb-3">
        <DashboardCard label="Portfolio value" value={inr(value)} />
        <DashboardCard label="Risk assessment" value={client.risk} />
        <DashboardCard label="Return" value={`${client.returns}%`} />
      </div>
      <div className="row g-3">
        <ChartCard title="Asset allocation"><AllocationPie data={types.map((label, i) => ({ label, value: (value * now[i]) / 100 }))} /></ChartCard>
        <ChartCard title="Investment performance (illustrative)"><TrendChart data={['Q1', 'Q2', 'Q3', 'Q4'].map((label, i) => ({ label, value: Math.round(value * [0.91, 0.94, 0.97, 1][i]) }))} /></ChartCard>
        <ChartCard title="Rebalancing" className="col-12">
          <div className="table-responsive">
            <table className="table">
              <thead><tr><th>Asset</th><th>Current</th><th>Target</th><th>Suggested trade</th></tr></thead>
              <tbody>
                {types.map((t, i) => {
                  const diff = ((target[i] - now[i]) * value) / 100
                  return <tr key={t}><td>{t}</td><td>{now[i]}%</td><td>{target[i]}%</td><td>{diff === 0 ? 'No change' : `${diff > 0 ? 'Buy' : 'Sell'} ${inr(Math.abs(diff))}`}</td></tr>
                })}
              </tbody>
            </table>
          </div>
          <button className="btn btn-primary" onClick={() => notify('Proposal prepared (demo). No trades were placed.', 'info')}>Prepare proposal</button>
        </ChartCard>
        <ChartCard title="Transaction history (demo)" className="col-12">
          {['Buy: index fund', 'Sell: debt fund', 'Buy: gold bond'].map((h, i) => <p key={h} className="d-flex justify-content-between border-bottom pb-2">{h}<span>{inr(value * 0.01 * (i + 2))}</span></p>)}
        </ChartCard>
      </div>
    </>
  )
}
