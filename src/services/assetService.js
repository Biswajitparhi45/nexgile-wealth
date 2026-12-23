import { crud } from './api'

export default {
  assets: crud('assets'),
  liabilities: crud('liabilities'),
}
