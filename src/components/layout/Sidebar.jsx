import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Wallet, Landmark, PiggyBank, GraduationCap, Briefcase, Settings, UserRound, LogOut, Gem } from 'lucide-react'
import { useApp } from '../../context/AppContext'

const menu = [
  ['Dashboard', LayoutDashboard, '/dashboard'],
  ['Wealth management', Wallet, [['Overview', '/wealth'], ['My assets', '/wealth/assets'], ['Investments', '/wealth/investments'], ['Liabilities', '/wealth/liabilities'], ['Transactions', '/wealth/transactions']]],
  ['Tax and estate', Landmark, [['Tax dashboard', '/tax'], ['Tax records', '/tax/records'], ['Estate planning', '/tax/estate'], ['Donations', '/tax/donations']]],
  ['Retirement plans', PiggyBank, [['Plan overview', '/retirement'], ['Contributions', '/retirement/contributions'], ['Participants', '/retirement/participants']]],
  ['Education', GraduationCap, [['Retirement calculator', '/education/calculator'], ['Learning resources', '/education/resources']]],
  ['Advisor workstation', Briefcase, [['Clients', '/advisor/clients'], ['Portfolio analysis', '/advisor/analysis'], ['Reports', '/advisor/reports']]],
  ['Settings', Settings, '/settings'],
  ['My profile', UserRound, '/profile'],
]

export default function Sidebar({ collapsed, open, onNavigate, onExpand }) {
  const { logout } = useApp()
  return (
    <aside className={`sidebar ${collapsed ? 'collapsed' : ''} ${open ? 'open' : ''}`}>
      <div className="brand"><Gem size={24} /><span>NEXGILE WEALTH</span></div>
      <nav>
        {menu.map(([label, Icon, target]) => typeof target === 'string' ? (
          <NavLink key={label} to={target} className="item" title={label} onClick={onNavigate}><Icon size={18} /><span>{label}</span></NavLink>
        ) : (
          <details key={label} open>
            <summary className="item" title={label} onClick={onExpand}><Icon size={18} /><span>{label}</span></summary>
            <div className="sub">{target.map(([name, to]) => <NavLink key={to} to={to} end className="item" onClick={onNavigate}>{name}</NavLink>)}</div>
          </details>
        ))}
        <button className="item" title="Logout" onClick={logout}><LogOut size={18} /><span>Logout</span></button>
      </nav>
    </aside>
  )
}
