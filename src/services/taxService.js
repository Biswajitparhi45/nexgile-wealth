import { crud } from './api'

export default {
  records: crud('taxRecords'),
  documents: crud('taxDocuments'),
  beneficiaries: crud('beneficiaries'),
  estate: crud('estatePlans'),
  donations: crud('donations'),
}
