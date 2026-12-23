import { crud } from './api'

export default {
  contributions: crud('contributions'),
  participants: crud('participants'),
}
