import { Eye, Pencil, Trash2 } from 'lucide-react'
import StatusBadge from './StatusBadge'
import EmptyState from './EmptyState'
import { inr } from '../../utils/format'

export const show = (value, type) => (type === 'money' ? inr(value) : value)

export default function DataTable({ fields, rows, onView, onEdit, onDelete }) {
  if (!rows.length) return <EmptyState text="No records to show. Change the search or add one." />
  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead><tr>{fields.map(([k, label]) => <th key={k}>{label}</th>)}{onEdit && <th className="text-end">Actions</th>}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id}>
              {fields.map(([k, , type]) => <td key={k}>{k === 'status' || k === 'type' ? <StatusBadge value={row[k]} /> : show(row[k], type)}</td>)}
              {onEdit && (
                <td className="text-end text-nowrap">
                  <button className="btn btn-sm" aria-label="View" onClick={() => onView(row)}><Eye size={16} /></button>
                  <button className="btn btn-sm" aria-label="Edit" onClick={() => onEdit(row)}><Pencil size={16} /></button>
                  <button className="btn btn-sm text-danger" aria-label="Delete" onClick={() => onDelete(row)}><Trash2 size={16} /></button>
                </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
