import useCollection from '../../hooks/useCollection'
import retirementService from '../../services/retirementService'
import DashboardCard from '../../components/common/DashboardCard'
import StatusBadge from '../../components/common/StatusBadge'
import ChartCard from '../../components/charts/ChartCard'
import { CompareBars, TrendChart } from '../../components/charts/Charts'
import { inr, sum } from '../../utils/format'

const history = [['2022', 2400000], ['2023', 2750000], ['2024', 3100000], ['2025', 3350000], ['2026', 3580000]].map(([label, value]) => ({ label, value }))
const compliance = [['Monthly contribution filing', 'Completed'], ['Nomination forms', 'Pending'], ['Annual plan audit', 'Pending']]

export default function PlanOverview() {
  const c = useCollection(retirementService.contributions)
  const p = useCollection(retirementService.participants)
  return (
    <>
      <h1 className="h3">Retirement plan overview</h1>
      <div className="row g-3 mb-3">
        <DashboardCard label="Plan assets" value={inr(sum(p.rows, 'balance'))} />
        <DashboardCard label="Participants" value={p.rows.length} />
        <DashboardCard label="Monthly benefits (projected)" value={inr(sum(p.rows, 'benefit'))} />
      </div>
      <div className="row g-3">
        <ChartCard title="Contributions by participant">
          <CompareBars keys={['Employee', 'Employer']} data={c.rows.map((r) => ({ label: r.name, Employee: +r.employee, Employer: +r.employer }))} />
        </ChartCard>
        <ChartCard title="Plan performance (demo)"><TrendChart data={history} /></ChartCard>
        <ChartCard title="Compliance overview (demo)" className="col-12">
          {compliance.map(([n, s]) => <p key={n} className="d-flex justify-content-between border-bottom pb-2">{n}<StatusBadge value={s} /></p>)}
        </ChartCard>
      </div>
    </>
  )
}
