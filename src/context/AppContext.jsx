import { createContext, useContext, useState } from 'react'
import authService from '../services/authService'
import { DEMO } from '../services/api'

// Set to false to show the login page again.
const SKIP_LOGIN = true
const guest = { name: 'Demo User', email: 'demo@nexgile.com', phone: '', accountType: 'Individual' }

const Ctx = createContext()
export const useApp = () => useContext(Ctx)
const readUser = () => {
  try { return JSON.parse(localStorage.getItem('nx_user') || sessionStorage.getItem('nx_user')) } catch { return null }
}

export function AppProvider({ children }) {
  const [user, setUser] = useState(() => readUser() || (DEMO && SKIP_LOGIN ? guest : null))
  const [toasts, setToasts] = useState([])
  const notify = (text, type = 'success') => {
    const id = Date.now() + Math.random()
    setToasts((t) => [...t, { id, text, type }])
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000)
  }
  const saveUser = (u, remember = !!localStorage.getItem('nx_user')) => {
    ;(remember ? localStorage : sessionStorage).setItem('nx_user', JSON.stringify(u))
    setUser(u)
  }
  const login = async (form) => saveUser(await authService.login(form), !!form.remember)
  const logout = () => {
    ;[localStorage, sessionStorage].forEach((s) => s.removeItem('nx_user'))
    setUser(null)
  }
  return (
    <Ctx.Provider value={{ user, saveUser, login, logout, notify }}>
      {children}
      <div className="toast-stack" role="status">
        {toasts.map((t) => <div key={t.id} className={`alert alert-${t.type} shadow-sm mb-2`}>{t.text}</div>)}
      </div>
    </Ctx.Provider>
  )
}
