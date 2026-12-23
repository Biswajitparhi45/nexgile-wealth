export const inr = (n) => '₹' + Math.round(Number(n) || 0).toLocaleString('en-IN')
export const sum = (rows, key = 'amount') => rows.reduce((t, r) => t + Number(r[key] || 0), 0)
export const isEmail = (v) => /^\S+@\S+\.\S+$/.test(v)
