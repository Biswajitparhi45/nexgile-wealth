import useCollection from '../../hooks/useCollection'
import taxService from '../../services/taxService'
import DashboardCard from '../../components/common/DashboardCard'
import ChartCard from '../../components/charts/ChartCard'
import { CompareBars } from '../../components/charts/Charts'
import { inr, sum } from '../../utils/format'

export default function TaxDashboard() {
  const records = useCollection(taxService.records)
  const gifts = useCollection(taxService.donations)
  const latest = [...records.rows].sort((a, b) => b.year.localeCompare(a.year))[0] || {}
  return (
    <>
      <h1 className="h3">Tax dashboard</h1>
      <div className="row g-3 mb-3">
        <DashboardCard label="Income" value={inr(latest.income)} note={latest.year} />
        <DashboardCard label="Tax paid" value={inr(latest.taxPaid)} note={latest.year} />
        <DashboardCard label="Donations" value={inr(sum(gifts.rows))} note="All recorded gifts" />
      </div>
      <div className="row g-3">
        <ChartCard title="Capital gains overview (demo)">
          <CompareBars keys={['Short term', 'Long term']} data={[{ label: '2024-25', 'Short term': 24000, 'Long term': 68000 }, { label: '2025-26', 'Short term': 31000, 'Long term': 112000 }]} />
        </ChartCard>
        <ChartCard title="Tax-saving areas to review">
          <ul>
            <li>PPF, ELSS and life insurance (old regime)</li>
            <li>Health insurance premiums (old regime)</li>
            <li>NPS contributions (rules differ by regime)</li>
            <li>Eligible donations (old regime)</li>
          </ul>
          <p className="small text-secondary">Rules and limits change. Confirm them with a tax professional.</p>
        </ChartCard>
      </div>
    </>
  )
}
