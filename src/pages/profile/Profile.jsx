import { useState } from 'react'
import FormInput from '../../components/forms/FormInput'
import { useApp } from '../../context/AppContext'
import userService from '../../services/userService'
import authService from '../../services/authService'

const empty = { current: '', next: '', confirm: '' }

export default function Profile() {
  const { user, saveUser, logout, notify } = useApp()
  const [form, setForm] = useState(user)
  const [pass, setPass] = useState(empty)

  const saveProfile = async (e) => {
    e.preventDefault()
    if (!form.name.trim()) return notify('Enter your name', 'warning')
    try { saveUser({ ...user, ...(await userService.updateProfile(form)) }); notify('Profile saved') }
    catch { notify('Profile was not saved', 'danger') }
  }
  const changePassword = async (e) => {
    e.preventDefault()
    if (!pass.current || pass.next.length < 6 || pass.next !== pass.confirm) return notify('Enter your current password and two matching new ones (6+ characters)', 'warning')
    try {
      await authService.changePassword(pass)
      setPass(empty)
      notify('Checked (demo mode does not store passwords)', 'info')
    } catch { notify('Password was not changed', 'danger') }
  }
  const input = (state, set, key, label, type) => <FormInput label={label} type={type} value={state[key]} onChange={(v) => set({ ...state, [key]: v })} />

  return (
    <>
      <h1 className="h3">My profile</h1>
      <div className="row g-3">
        <div className="col-lg-6"><form className="panel" onSubmit={saveProfile}>
          {input(form, setForm, 'name', 'Full name')}{input(form, setForm, 'phone', 'Phone number', 'tel')}
          <p>Email: {user.email}<br />Account type: {user.accountType}</p>
          <button className="btn btn-primary me-2">Save profile</button>
          <button type="button" className="btn btn-outline-danger" onClick={logout}>Logout</button>
        </form></div>
        <div className="col-lg-6"><form className="panel" onSubmit={changePassword}>
          {input(pass, setPass, 'current', 'Current password', 'password')}{input(pass, setPass, 'next', 'New password', 'password')}{input(pass, setPass, 'confirm', 'Confirm new password', 'password')}
          <button className="btn btn-primary">Change password</button>
        </form></div>
      </div>
    </>
  )
}
