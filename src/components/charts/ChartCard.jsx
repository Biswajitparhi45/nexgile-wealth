export default function ChartCard({ title, children, className = 'col-12 col-xl-6' }) {
  return <div className={className}><div className="panel h-100"><h2 className="h6 mb-3">{title}</h2>{children}</div></div>
}
