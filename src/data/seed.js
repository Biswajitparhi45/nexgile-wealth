// DEMO DATA ONLY. Not real financial information.
const list = (keys, rows) => rows.map((r, i) => ({ id: i + 1, ...Object.fromEntries(keys.map((k, j) => [k, r[j]])) }))

export default {
  assets: list(['name', 'category', 'amount'], [['Flat in Whitefield', 'Real estate', 2500000], ['HDFC savings account', 'Bank account', 300000], ['SBI salary account', 'Bank account', 150000], ['EPF and PPF', 'Retirement', 250000], ['Gold holdings', 'Gold', 150000]]),
  investments: list(['name', 'category', 'amount', 'returns'], [['Nifty 50 index fund', 'Equity', 700000, 13.2], ['Flexi cap fund', 'Equity', 350000, 15.1], ['Government bonds', 'Debt', 400000, 7.4], ['Fixed deposit', 'Debt', 250000, 7.1], ['Sovereign gold bond', 'Gold', 150000, 11.8]]),
  liabilities: list(['name', 'lender', 'amount', 'emi'], [['Home loan', 'HDFC', 500000, 12500], ['Car loan', 'ICICI', 120000, 6200]]),
  transactions: list(['date', 'name', 'type', 'amount'], [['2026-12-20', 'SIP: Nifty 50 fund', 'Investment', 15000], ['2026-12-12', 'Groceries', 'Expense', 9000], ['2026-12-07', 'Utilities and travel', 'Expense', 11000], ['2026-12-05', 'Home and car EMI', 'Expense', 25000], ['2026-12-01', 'Salary credit', 'Income', 120000], ['2026-11-01', 'Salary credit', 'Income', 120000]]),
  goals: list(['name', 'saved', 'target'], [['Emergency fund', 270000, 300000], ["Child's education", 650000, 2000000], ['Retirement corpus', 2100000, 30000000]]),
  notifications: list(['name', 'date'], [['Advance tax instalment was due on 15 December', '2026-12-15'], ['Car loan EMI due on 5 January', '2026-12-22']]),
  taxRecords: list(['year', 'income', 'taxPaid', 'status'], [['2025-26', 1440000, 98000, 'Filed'], ['2024-25', 1260000, 86000, 'Filed']]),
  taxDocuments: list(['name', 'year', 'status'], [['Form 16', '2025-26', 'Verified'], ['Capital gains statement', '2025-26', 'Pending']]),
  beneficiaries: list(['name', 'relation', 'share'], [['Ananya Sharma', 'Spouse', 60], ['Aarav Sharma', 'Son', 40]]),
  estatePlans: list(['name', 'reviewed', 'status'], [['Will', '2025-08-10', 'Active'], ['Power of attorney', '2026-01-15', 'Pending']]),
  donations: list(['name', 'date', 'amount'], [['Akshaya Patra Foundation', '2026-08-15', 15000], ['CRY India', '2026-11-02', 10000]]),
  contributions: list(['name', 'month', 'employee', 'employer'], [['Priya Nair', '2026-12', 9600, 9600], ['Rahul Verma', '2026-12', 7200, 7200], ['Sneha Das', '2026-12', 12000, 12000]]),
  participants: list(['name', 'age', 'balance', 'benefit', 'status'], [['Priya Nair', 34, 820000, 42000, 'Active'], ['Rahul Verma', 29, 310000, 36000, 'Active'], ['Sneha Das', 51, 2450000, 58000, 'Pending']]),
  clients: list(['name', 'risk', 'amount', 'returns'], [['Arjun Mehta', 'Moderate', 4200000, 11.4], ['Kavya Iyer', 'Aggressive', 7800000, 14.9], ['Rohit Sen', 'Conservative', 2600000, 8.2]]),
  meetings: list(['name', 'date', 'topic', 'status'], [['Arjun Mehta', '2027-01-06', 'Annual review', 'Pending'], ['Kavya Iyer', '2027-01-09', 'Rebalancing', 'Pending']]),
  notes: list(['name', 'date', 'note'], [['Rohit Sen', '2026-12-10', 'Prefers capital protection']]),
  reports: list(['name', 'date', 'status'], [['Arjun Mehta: Q3 portfolio report', '2026-10-12', 'Verified']]),
}
