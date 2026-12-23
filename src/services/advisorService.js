import { crud } from './api'

export default {
  clients: crud('clients'),
  meetings: crud('meetings'),
  notes: crud('notes'),
  reports: crud('reports'),
}
