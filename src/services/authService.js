import api, { DEMO } from './api'

// Demo mode accepts any valid email and never stores passwords.
const demoUser = (f) => ({ name: f.name || f.email.split('@')[0], email: f.email, phone: f.phone || '', accountType: f.accountType || 'Individual' })
const post = (url, body, demo) => (DEMO ? Promise.resolve(demo) : api.post(url, body).then((r) => r.data))

export default {
  login: (f) => post('/auth/login', f, demoUser(f)),
  register: (f) => post('/auth/register', f, demoUser(f)),
  forgotPassword: (email) => post('/auth/forgot-password', { email }, {}),
  changePassword: (body) => post('/auth/change-password', body, {}),
}
