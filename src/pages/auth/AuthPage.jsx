import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { Gem } from 'lucide-react'
import FormInput from '../../components/forms/FormInput'
import { useApp } from '../../context/AppContext'
import authService from '../../services/authService'
import { isEmail } from '../../utils/format'

const titles = { login: 'Sign in', register: 'Create your account', forgot: 'Reset your password' }
const buttons = { login: 'Sign in', register: 'Create account', forgot: 'Send reset link' }

export default function AuthPage({ mode }) {
  const { user, login, saveUser, notify } = useApp()
  const [form, setForm] = useState({})
  const [errors, setErrors] = useState({})
  const [busy, setBusy] = useState(false)
  const navigate = useNavigate()
  if (user) return <Navigate to="/dashboard" />

  const field = (key, label, type = 'text', options) => (
    <FormInput label={label} type={type} options={options} value={form[key]} error={errors[key]} onChange={(v) => setForm({ ...form, [key]: v })} />
  )
  const submit = async (e) => {
    e.preventDefault()
    const bad = {}
    if (!isEmail(form.email || '')) bad.email = 'Enter a valid email address'
    if (mode !== 'forgot' && (form.password || '').length < 6) bad.password = 'Use at least 6 characters'
    if (mode === 'register') {
      if (!form.name?.trim()) bad.name = 'Enter your full name'
      if (!/^[6-9]\d{9}$/.test(form.phone || '')) bad.phone = 'Enter a 10-digit mobile number'
      if (form.confirm !== form.password) bad.confirm = 'Passwords do not match'
      if (!form.accountType) bad.accountType = 'Choose an account type'
    }
    setErrors(bad)
    if (Object.keys(bad).length) return
    setBusy(true)
    try {
      if (mode === 'login') await login(form)
      if (mode === 'register') saveUser(await authService.register(form), true)
      if (mode === 'forgot') {
        await authService.forgotPassword(form.email)
        notify('Demo only: no email is sent. Your backend will send the reset link.', 'info')
        navigate('/login')
      }
    } catch { notify('Request failed. Check your details and the API.', 'danger') }
    setBusy(false)
  }

  return (
    <div className="auth">
      <div className="auth-side"><div className="brand"><Gem size={32} /><span>NEXGILE WEALTH</span></div><h2>Your whole balance sheet, in one place.</h2></div>
      <form className="auth-form" onSubmit={submit} noValidate>
        <h1 className="h3 mb-4">{titles[mode]}</h1>
        {mode === 'register' && <>{field('name', 'Full name')}{field('phone', 'Phone number', 'tel')}</>}
        {field('email', 'Email', 'email')}
        {mode !== 'forgot' && field('password', 'Password', 'password')}
        {mode === 'register' && <>{field('confirm', 'Confirm password', 'password')}{field('accountType', 'Account type', 'text', ['Individual', 'Plan sponsor', 'Participant', 'Advisor'])}</>}
        {mode === 'login' && (
          <div className="d-flex justify-content-between mb-3">
            <label><input type="checkbox" onChange={(e) => setForm({ ...form, remember: e.target.checked })} /> Remember me</label>
            <Link to="/forgot-password">Forgot password?</Link>
          </div>
        )}
        <button className="btn btn-primary w-100 mb-3" disabled={busy}>{busy ? 'Please wait' : buttons[mode]}</button>
        {mode === 'login' ? <p>New here? <Link to="/register">Create an account</Link></p> : <Link to="/login">Back to sign in</Link>}
        {mode === 'login' && <p className="small text-secondary">Demo mode: any email and a 6+ character password works.</p>}
      </form>
    </div>
  )
}
