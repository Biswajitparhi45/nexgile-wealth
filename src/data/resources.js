// Each entry describes one table page. Add a field here and the table and form update.
import assetService from '../services/assetService'
import investmentService from '../services/investmentService'
import transactionService from '../services/transactionService'
import dashboardService from '../services/dashboardService'
import taxService from '../services/taxService'
import retirementService from '../services/retirementService'
import advisorService from '../services/advisorService'

// field: [key, label, type, options]
const name = ['name', 'Name', 'text']
const amount = ['amount', 'Amount', 'money']
const date = ['date', 'Date', 'date']
const status = (...o) => ['status', 'Status', 'select', o]
const r = (title, service, fields) => ({ title, service, fields })

export default {
  assets: r('My assets', assetService.assets, [name, ['category', 'Category', 'select', ['Bank account', 'Real estate', 'Retirement', 'Gold', 'Other']], amount]),
  investments: r('Investments', investmentService.investments, [name, ['category', 'Category', 'select', ['Equity', 'Debt', 'Gold']], amount, ['returns', 'Return %', 'number']]),
  liabilities: r('Loans and liabilities', assetService.liabilities, [name, ['lender', 'Lender', 'text'], ['amount', 'Outstanding', 'money'], ['emi', 'Monthly EMI', 'money']]),
  transactions: r('Income, expenses and transactions', transactionService.transactions, [date, name, ['type', 'Type', 'select', ['Income', 'Expense', 'Investment']], amount]),
  goals: r('Financial goals', dashboardService.goals, [name, ['saved', 'Saved', 'money'], ['target', 'Target', 'money']]),
  records: r('Tax records', taxService.records, [['year', 'Financial year', 'text'], ['income', 'Income', 'money'], ['taxPaid', 'Tax paid', 'money'], status('Filed', 'Pending')]),
  documents: r('Tax documents (details only)', taxService.documents, [name, ['year', 'Financial year', 'text'], status('Verified', 'Pending')]),
  beneficiaries: r('Beneficiaries', taxService.beneficiaries, [name, ['relation', 'Relation', 'text'], ['share', 'Share %', 'number']]),
  estate: r('Estate plan', taxService.estate, [name, ['reviewed', 'Last reviewed', 'date'], status('Active', 'Pending')]),
  donations: r('Charitable donations', taxService.donations, [name, date, amount]),
  contributions: r('Employee and employer contributions', retirementService.contributions, [name, ['month', 'Month', 'month'], ['employee', 'Employee', 'money'], ['employer', 'Employer', 'money']]),
  participants: r('Participants and benefits', retirementService.participants, [name, ['age', 'Age', 'number'], ['balance', 'Plan balance', 'money'], ['benefit', 'Monthly benefit', 'money'], status('Active', 'Pending')]),
  clients: r('Clients', advisorService.clients, [name, ['risk', 'Risk profile', 'select', ['Conservative', 'Moderate', 'Aggressive']], ['amount', 'Portfolio value', 'money'], ['returns', 'Return %', 'number']]),
  meetings: r('Meeting schedule', advisorService.meetings, [name, date, ['topic', 'Topic', 'text'], status('Pending', 'Completed')]),
  notes: r('Advisor notes', advisorService.notes, [name, date, ['note', 'Note', 'text']]),
  reports: r('Client reports', advisorService.reports, [name, date, status('Verified', 'Pending')]),
}
