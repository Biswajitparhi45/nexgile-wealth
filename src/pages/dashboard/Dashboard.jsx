import { Link } from 'react-router-dom'
import { Wallet, TrendingUp, CreditCard, ArrowDownCircle, ArrowUpCircle } from 'lucide-react'
import useCollection from '../../hooks/useCollection'
import assetService from '../../services/assetService'
import investmentService from '../../services/investmentService'
import transactionService from '../../services/transactionService'
import dashboardService from '../../services/dashboardService'
import DashboardCard from '../../components/common/DashboardCard'
import DataTable from '../../components/common/DataTable'
import LoadingSpinner from '../../components/common/LoadingSpinner'
import ChartCard from '../../components/charts/ChartCard'
import { TrendChart, AllocationPie } from '../../components/charts/Charts'
import resources from '../../data/resources'
import { useApp } from '../../context/AppContext'
import { inr, sum } from '../../utils/format'

// Used for both the main dashboard and the individual wealth overview.
export default function Dashboard({ title }) {
  const { user } = useApp()
  const assets = useCollection(assetService.assets)
  const debts = useCollection(assetService.liabilities)
  const inv = useCollection(investmentService.investments)
  const tx = useCollection(transactionService.transactions)
  const goals = useCollection(dashboardService.goals)
  const alerts = useCollection(dashboardService.notifications)
  if ([assets, debts, inv, tx].some((c) => c.loading)) return <LoadingSpinner />

  const invested = sum(inv.rows)
  const total = sum(assets.rows) + invested
  const owed = sum(debts.rows)
  const net = total - owed
  const newest = [...tx.rows].sort((a, b) => b.date.localeCompare(a.date))
  const month = newest[0]?.date.slice(0, 7)
  const monthly = (type) => sum(newest.filter((t) => t.type === type && t.date.startsWith(month)))
  const allocation = Object.entries([...assets.rows, ...inv.rows.map((i) => ({ ...i, category: 'Investments' }))]
    .reduce((acc, a) => ({ ...acc, [a.category]: (acc[a.category] || 0) + Number(a.amount) }), {}))
    .map(([label, value]) => ({ label, value }))
  // Illustrative history that ends at today's figures
  const trend = (end) => ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'].map((label, i) => ({ label, value: Math.round(end * [0.9, 0.92, 0.91, 0.95, 0.97, 1][i]) }))
  const actions = [['Add asset', '/wealth/assets'], ['Add investment', '/wealth/investments'], ['Record transaction', '/wealth/transactions'], ['Plan retirement', '/education/calculator']]

  return (
    <>
      <h1 className="h3">{title || `Welcome back, ${user.name}`}</h1>
      <div className="panel balance mb-3">
        <span>Total net worth</span>
        <div className="figure">{inr(net)}</div>
        <div className="bar"><i style={{ width: `${total ? (Math.max(net, 0) / total) * 100 : 0}%` }} /></div>
        <small>{inr(total)} in assets, of which {inr(owed)} is owed</small>
      </div>
      <div className="row g-3 mb-3">
        <DashboardCard label="Total assets" value={inr(total)} icon={Wallet} />
        <DashboardCard label="Total investments" value={inr(invested)} icon={TrendingUp} />
        <DashboardCard label="Total liabilities" value={inr(owed)} icon={CreditCard} />
        <DashboardCard label="Monthly income" value={inr(monthly('Income'))} icon={ArrowDownCircle} />
        <DashboardCard label="Monthly expenses" value={inr(monthly('Expense'))} icon={ArrowUpCircle} />
        <DashboardCard label="Monthly surplus" value={inr(monthly('Income') - monthly('Expense'))} />
      </div>
      <div className="d-flex flex-wrap gap-2 mb-3">{actions.map(([t, to]) => <Link key={to} to={to} className="btn btn-outline-primary">{t}</Link>)}</div>
      <div className="row g-3 mb-3">
        <ChartCard title="Portfolio performance (illustrative)"><TrendChart data={trend(invested)} /></ChartCard>
        <ChartCard title="Asset allocation"><AllocationPie data={allocation} /></ChartCard>
        <ChartCard title="Net worth tracking (illustrative)"><TrendChart data={trend(net)} /></ChartCard>
        <ChartCard title="Goal progress">
          {goals.rows.map((g) => {
            const pct = Math.min(100, Math.round((g.saved / g.target) * 100) || 0)
            return (
              <div key={g.id} className="mb-3">
                <div className="d-flex justify-content-between"><span>{g.name}</span><span>{pct}%</span></div>
                <div className="progress"><div className="progress-bar" style={{ width: `${pct}%` }} /></div>
                <small className="text-secondary">{inr(g.saved)} of {inr(g.target)}</small>
              </div>
            )
          })}
          <Link to="/wealth">Manage goals</Link>
        </ChartCard>
        <ChartCard title="Recent transactions"><DataTable fields={resources.transactions.fields} rows={newest.slice(0, 5)} /></ChartCard>
        <ChartCard title="Notifications">{alerts.rows.map((n) => <p key={n.id} className="border-bottom pb-2">{n.name}</p>)}</ChartCard>
      </div>
    </>
  )
}
