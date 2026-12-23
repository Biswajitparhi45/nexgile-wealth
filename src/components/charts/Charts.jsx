import { ResponsiveContainer, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from 'recharts'
import { inr } from '../../utils/format'

const COLORS = ['#132a4f', '#2563eb', '#60a5fa', '#c9972b', '#0f8a6c', '#94a3b8']
const short = (n) => (n >= 100000 ? `₹${+(n / 100000).toFixed(1)}L` : n >= 1000 ? `₹${n / 1000}k` : n)

export function TrendChart({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <AreaChart data={data}>
        <CartesianGrid vertical={false} stroke="#e5e9f0" />
        <XAxis dataKey="label" /><YAxis tickFormatter={short} /><Tooltip formatter={inr} />
        <Area dataKey="value" name="Value" stroke="#2563eb" fill="#dbeafe" strokeWidth={2} />
      </AreaChart>
    </ResponsiveContainer>
  )
}
export function AllocationPie({ data }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="label" innerRadius={55} outerRadius={85}>
          {data.map((d, i) => <Cell key={d.label} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip formatter={inr} /><Legend />
      </PieChart>
    </ResponsiveContainer>
  )
}
export function CompareBars({ data, keys }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <CartesianGrid vertical={false} stroke="#e5e9f0" />
        <XAxis dataKey="label" /><YAxis tickFormatter={short} /><Tooltip formatter={inr} /><Legend />
        {keys.map((k, i) => <Bar key={k} dataKey={k} fill={COLORS[i]} radius={[4, 4, 0, 0]} />)}
      </BarChart>
    </ResponsiveContainer>
  )
}
