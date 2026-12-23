import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from './Sidebar'
import Navbar from './Navbar'

export default function Layout() {
  const [collapsed, setCollapsed] = useState(false)
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const toggle = () => (window.innerWidth < 992 ? setOpen(!open) : setCollapsed(!collapsed))
  return (
    <div className="shell">
      <Sidebar collapsed={collapsed} open={open} onNavigate={() => setOpen(false)} onExpand={() => collapsed && setCollapsed(false)} />
      {open && <div className="scrim" onClick={() => setOpen(false)} />}
      <div className="content">
        <Navbar onMenu={toggle} />
        <main key={pathname}><Outlet /></main>
        <p className="text-center text-secondary small">Demo data for illustration only. Not financial or tax advice.</p>
      </div>
    </div>
  )
}
