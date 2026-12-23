import { Search } from 'lucide-react'
export default function SearchBar({ value, onChange, placeholder = 'Search' }) {
  return (
    <div className="input-group search">
      <span className="input-group-text bg-white"><Search size={16} /></span>
      <input className="form-control" aria-label={placeholder} placeholder={placeholder} value={value} onChange={(e) => onChange(e.target.value)} />
    </div>
  )
}
