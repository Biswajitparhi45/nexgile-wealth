export default function DashboardCard({ label, value, icon: Icon, note }) {
  return (
    <div className="col-12 col-sm-6 col-xl-4">
      <div className="panel h-100">
        <div className="d-flex justify-content-between text-secondary"><span>{label}</span>{Icon && <Icon size={18} />}</div>
        <div className="figure">{value}</div>
        {note && <small className="text-secondary">{note}</small>}
      </div>
    </div>
  )
}
