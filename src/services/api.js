import axios from 'axios'
import seed from '../data/seed'

export const DEMO = import.meta.env.VITE_USE_DEMO !== 'false'
const api = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080/api', timeout: 8000 })

// Attaches the token once your Spring Boot login returns one.
api.interceptors.request.use((config) => {
  const raw = localStorage.getItem('nx_user') || sessionStorage.getItem('nx_user')
  const token = raw && JSON.parse(raw).token
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

// Demo storage, used only in demo mode
const read = (name) => JSON.parse(localStorage.getItem('nx_' + name)) || seed[name] || []
const write = (name, rows) => localStorage.setItem('nx_' + name, JSON.stringify(rows))
const wait = (value) => new Promise((done) => setTimeout(() => done(value), 250))

// GET, POST, PUT, DELETE for one REST resource
export function crud(name) {
  return {
    getAll: () => (DEMO ? wait(read(name)) : api.get(`/${name}`).then((r) => r.data)),
    create: (item) => {
      if (!DEMO) return api.post(`/${name}`, item).then((r) => r.data)
      const row = { ...item, id: Date.now() }
      write(name, [row, ...read(name)])
      return wait(row)
    },
    update: (id, item) => {
      if (!DEMO) return api.put(`/${name}/${id}`, item).then((r) => r.data)
      write(name, read(name).map((r) => (r.id === id ? { ...item, id } : r)))
      return wait(item)
    },
    remove: (id) => {
      if (!DEMO) return api.delete(`/${name}/${id}`)
      write(name, read(name).filter((r) => r.id !== id))
      return wait()
    },
  }
}
export default api
