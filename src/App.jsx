import { Navigate, Route, Routes } from 'react-router-dom'
import { useApp } from './context/AppContext'
import Layout from './components/layout/Layout'
import ResourceSection from './components/common/ResourceSection'
import resources from './data/resources'
import AuthPage from './pages/auth/AuthPage'
import Dashboard from './pages/dashboard/Dashboard'
import TaxDashboard from './pages/tax/TaxDashboard'
import PlanOverview from './pages/retirement/PlanOverview'
import Calculator from './pages/education/Calculator'
import Resources from './pages/education/Resources'
import Analysis from './pages/advisor/Analysis'
import Profile from './pages/profile/Profile'
import Settings from './pages/profile/Settings'

// One page that shows one or more tables
const tables = (...keys) => keys.map((k) => <ResourceSection key={k} config={resources[k]} />)

export default function App() {
  const { user } = useApp()
  return (
    <Routes>
      <Route path="/login" element={<AuthPage key="login" mode="login" />} />
      <Route path="/register" element={<AuthPage key="register" mode="register" />} />
      <Route path="/forgot-password" element={<AuthPage key="forgot" mode="forgot" />} />
      <Route element={user ? <Layout /> : <Navigate to="/login" />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/wealth" element={<><Dashboard title="Individual wealth overview" />{tables('goals')}</>} />
        <Route path="/wealth/assets" element={tables('assets')} />
        <Route path="/wealth/investments" element={tables('investments')} />
        <Route path="/wealth/liabilities" element={tables('liabilities')} />
        <Route path="/wealth/transactions" element={tables('transactions')} />
        <Route path="/tax" element={<TaxDashboard />} />
        <Route path="/tax/records" element={tables('records', 'documents')} />
        <Route path="/tax/estate" element={tables('estate', 'beneficiaries')} />
        <Route path="/tax/donations" element={tables('donations')} />
        <Route path="/retirement" element={<PlanOverview />} />
        <Route path="/retirement/contributions" element={tables('contributions')} />
        <Route path="/retirement/participants" element={tables('participants')} />
        <Route path="/education/calculator" element={<Calculator />} />
        <Route path="/education/resources" element={<Resources />} />
        <Route path="/advisor/clients" element={tables('clients')} />
        <Route path="/advisor/analysis" element={<Analysis />} />
        <Route path="/advisor/reports" element={tables('reports', 'meetings', 'notes')} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/settings" element={<Settings />} />
      </Route>
      <Route path="*" element={<Navigate to="/dashboard" />} />
    </Routes>
  )
}
