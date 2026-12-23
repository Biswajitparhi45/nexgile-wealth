import { useCallback, useEffect, useState } from 'react'
import { useApp } from '../context/AppContext'

export default function useCollection(service) {
  const { notify } = useApp()
  const [rows, setRows] = useState([])
  const [loading, setLoading] = useState(true)
  const load = useCallback(() => service.getAll()
    .then(setRows)
    .catch(() => notify('Could not load data. Check that the API is running.', 'danger'))
    .finally(() => setLoading(false)), [service])
  useEffect(() => { load() }, [load])
  // Runs a create/update/delete, then reloads. Returns true on success.
  const run = async (action, message) => {
    try { await action(); await load(); notify(message); return true }
    catch { notify('That did not save. Please try again.', 'danger'); return false }
  }
  return { rows, loading, run }
}
