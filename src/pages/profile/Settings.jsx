import { useState } from 'react'
import ConfirmationDialog from '../../components/common/ConfirmationDialog'
import { DEMO } from '../../services/api'

export default function Settings() {
  const [ask, setAsk] = useState(false)
  const reset = () => {
    Object.keys(localStorage).filter((k) => k.startsWith('nx_') && k !== 'nx_user').forEach((k) => localStorage.removeItem(k))
    window.location.assign('/dashboard')
  }
  return (
    <>
      <h1 className="h3">Settings</h1>
      <div className="panel">
        <p>Data source: <strong>{DEMO ? 'Demo data in this browser' : 'Spring Boot API'}</strong></p>
        <button className="btn btn-outline-danger" disabled={!DEMO} onClick={() => setAsk(true)}>Reset demo data</button>
      </div>
      {ask && <ConfirmationDialog text="Remove your changes and restore the original demo data?" onConfirm={reset} onClose={() => setAsk(false)} />}
    </>
  )
}
