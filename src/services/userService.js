import api, { DEMO } from './api'
export default {
  getProfile: () => api.get('/users/me').then((r) => r.data),
  updateProfile: (body) => (DEMO ? Promise.resolve(body) : api.put('/users/me', body).then((r) => r.data)),
  deleteAccount: () => api.delete('/users/me'),
  create: (body) => api.post('/users', body).then((r) => r.data),
}
