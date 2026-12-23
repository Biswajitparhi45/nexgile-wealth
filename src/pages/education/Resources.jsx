import { useState } from 'react'
import SearchBar from '../../components/common/SearchBar'
import EmptyState from '../../components/common/EmptyState'

const items = [
  ['Investment education', 'What compounding does', 'Returns earn their own returns. Starting early gives them more years to build on each other.'],
  ['Investment education', 'Risk and diversification', 'Spreading money across equity, debt and gold means one bad market hurts less.'],
  ['Learning resources', 'How SIPs work', 'A fixed amount is invested each month, buying more units when prices are low and fewer when high.'],
  ['Financial guides', 'Build an emergency fund', 'Total your essential monthly costs, multiply by six, and keep that somewhere easy to withdraw.'],
  ['Financial guides', 'EPF, PPF and NPS', 'EPF is tied to employment, PPF is a government-backed long-term account, NPS is market-linked.'],
  ['Retirement goals', 'Set a retirement target', 'Estimate yearly spending, allow for inflation, then test your plan in the calculator.'],
]

export default function Resources() {
  const [q, setQ] = useState('')
  const found = items.filter((i) => i.join(' ').toLowerCase().includes(q.toLowerCase()))
  return (
    <>
      <div className="d-flex flex-wrap justify-content-between gap-2 mb-3"><h1 className="h3 mb-0">Learning resources</h1><SearchBar value={q} onChange={setQ} /></div>
      {!found.length && <EmptyState text="No guides match. Try another word." />}
      <div className="row g-3">
        {found.map(([type, title, body]) => (
          <div className="col-md-6" key={title}>
            <details className="panel"><summary><strong>{title}</strong><span className="d-block small text-secondary">{type}</span></summary><p className="mt-2 mb-0">{body}</p></details>
          </div>
        ))}
      </div>
    </>
  )
}
