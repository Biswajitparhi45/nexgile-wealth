import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Bell, Menu } from 'lucide-react'
import { useApp } from '../../context/AppContext'
import useCollection from '../../hooks/useCollection'
import dashboardService from '../../services/dashboardService'
import resources from '../../data/resources'
import Dropdown from '../common/Dropdown'
import SearchBar from '../common/SearchBar'

const paths = { assets: '/wealth/assets', investments: '/wealth/investments', liabilities: '/wealth/liabilities', transactions: '/wealth/transactions', goals: '/wealth', records: '/tax/records', documents: '/tax/records', beneficiaries: '/tax/estate', estate: '/tax/estate', donations: '/tax/donations', contributions: '/retirement/contributions', participants: '/retirement/participants', clients: '/advisor/clients', meetings: '/advisor/reports', notes: '/advisor/reports', reports: '/advisor/reports' }

export default function Navbar({ onMenu }) {
  const { user, logout } = useApp()
  const { rows } = useCollection(dashboardService.notifications)
  const [query, setQuery] = useState('')
  const navigate = useNavigate()
  const matches = query ? Object.entries(resources).filter(([, c]) => c.title.toLowerCase().includes(query.toLowerCase())) : []

  return (
    <header className="topbar">
      <button className="btn btn-light" aria-label="Toggle menu" onClick={onMenu}><Menu size={18} /></button>
      <div className="position-relative flex-grow-1 search">
        <SearchBar value={query} onChange={setQuery} placeholder="Find a page" />
        {query && (
          <div className="dropdown-menu show w-100">
            {matches.length ? matches.map(([key, c]) => (
              <button key={key} className="dropdown-item" onClick={() => { setQuery(''); navigate(paths[key]) }}>{c.title}</button>
            )) : <span className="dropdown-item-text">No page found</span>}
          </div>
        )}
      </div>
      <span className="ms-auto text-secondary d-none d-md-block">{new Date().toLocaleDateString('en-IN', { dateStyle: 'medium' })}</span>
      <Dropdown ariaLabel="Notifications" label={<><Bell size={18} /> {rows.length}</>}>
        {rows.map((n) => <span key={n.id} className="dropdown-item-text small">{n.name}</span>)}
      </Dropdown>
      <Dropdown ariaLabel="Account menu" label={<span className="avatar">{user.name[0].toUpperCase()}</span>}>
        <Link className="dropdown-item" to="/profile">My profile</Link>
        <Link className="dropdown-item" to="/settings">Settings</Link>
        <button className="dropdown-item" onClick={logout}>Logout</button>
      </Dropdown>
    </header>
  )
}
