import { useState } from 'react'
export default function Dropdown({ label, ariaLabel, children }) {
  const [open, setOpen] = useState(false)
  return (
    <div className="position-relative" onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}>
      <button className="btn btn-light" aria-label={ariaLabel} aria-expanded={open} onClick={() => setOpen(!open)}>{label}</button>
      {open && <div className="dropdown-menu show end-0 shadow" tabIndex={-1} onClick={() => setOpen(false)}>{children}</div>}
    </div>
  )
}
