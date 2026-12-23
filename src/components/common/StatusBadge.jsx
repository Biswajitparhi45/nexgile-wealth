const colors = { Filed: 'success', Verified: 'success', Active: 'success', Completed: 'success', Income: 'success', Pending: 'warning', Expense: 'danger', Investment: 'primary' }
export default function StatusBadge({ value }) {
  const c = colors[value] || 'secondary'
  return <span className={`badge bg-${c}-subtle text-${c}-emphasis`}>{value}</span>
}
