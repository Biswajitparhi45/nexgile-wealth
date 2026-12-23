import { useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'

export default function FormInput({ label, type = 'text', options, error, value, onChange }) {
  const [visible, setVisible] = useState(false)
  const isPassword = type === 'password'
  const props = { className: `form-control ${error ? 'is-invalid' : ''}`, value: value ?? '', onChange: (e) => onChange(e.target.value) }
  return (
    <label className="d-block mb-3 w-100">
      <span className="form-label d-block">{label}</span>
      <span className="input-group">
        {options ? (
          <select {...props}><option value="">Choose one</option>{options.map((o) => <option key={o}>{o}</option>)}</select>
        ) : (
          <input {...props} step="any" type={isPassword && visible ? 'text' : type} />
        )}
        {isPassword && (
          <button type="button" className="btn btn-outline-secondary" aria-label={visible ? 'Hide password' : 'Show password'} onClick={() => setVisible(!visible)}>
            {visible ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        )}
      </span>
      {error && <span className="text-danger small">{error}</span>}
    </label>
  )
}
