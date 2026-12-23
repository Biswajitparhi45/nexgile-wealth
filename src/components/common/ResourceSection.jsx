import { useState } from 'react'
import { Plus } from 'lucide-react'
import useCollection from '../../hooks/useCollection'
import FormInput from '../forms/FormInput'
import DataTable, { show } from './DataTable'
import SearchBar from './SearchBar'
import Modal from './Modal'
import ConfirmationDialog from './ConfirmationDialog'
import Pagination from './Pagination'
import LoadingSpinner from './LoadingSpinner'

const SIZE = 5

// A complete table with search, pagination, view, add, edit and delete.
export default function ResourceSection({ config }) {
  const { title, service, fields } = config
  const { rows, loading, run } = useCollection(service)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [modal, setModal] = useState(null) // { mode, item }
  const [errors, setErrors] = useState({})

  const found = rows.filter((r) => fields.map(([k]) => r[k]).join(' ').toLowerCase().includes(search.toLowerCase()))
  const pages = Math.max(1, Math.ceil(found.length / SIZE))
  const current = Math.min(page, pages)
  const open = (mode, item = {}) => { setErrors({}); setModal({ mode, item }) }
  const close = () => setModal(null)

  const save = async (e) => {
    e.preventDefault()
    const { item, mode } = modal
    const bad = {}
    fields.forEach(([k, label, type]) => {
      if (String(item[k] ?? '').trim() === '') bad[k] = `Enter ${label.toLowerCase()}`
      else if ((type === 'money' || type === 'number') && Number(item[k]) < 0 && k !== 'returns') bad[k] = 'Cannot be negative'
    })
    setErrors(bad)
    if (Object.keys(bad).length) return
    const ok = await run(() => (mode === 'add' ? service.create(item) : service.update(item.id, item)), 'Record saved')
    if (ok) close()
  }

  return (
    <section className="panel mb-4">
      <div className="d-flex flex-wrap justify-content-between gap-2 mb-3">
        <h2 className="h5 mb-0">{title}</h2>
        <div className="d-flex flex-wrap gap-2">
          <SearchBar value={search} onChange={(v) => { setSearch(v); setPage(1) }} />
          <button className="btn btn-primary" onClick={() => open('add')}><Plus size={16} /> Add</button>
        </div>
      </div>
      {loading ? <LoadingSpinner /> : (
        <>
          <DataTable fields={fields} rows={found.slice((current - 1) * SIZE, current * SIZE)}
            onView={(r) => open('view', r)} onEdit={(r) => open('edit', r)} onDelete={(r) => open('delete', r)} />
          <Pagination page={current} pages={pages} onChange={setPage} />
        </>
      )}
      {modal?.mode === 'delete' && (
        <ConfirmationDialog text="Delete this record? This cannot be undone." onClose={close}
          onConfirm={async () => (await run(() => service.remove(modal.item.id), 'Record deleted')) && close()} />
      )}
      {modal?.mode === 'view' && (
        <Modal title="Record details" onClose={close}>
          {fields.map(([k, label, type]) => <p key={k}><span className="text-secondary">{label}: </span>{show(modal.item[k], type)}</p>)}
        </Modal>
      )}
      {(modal?.mode === 'add' || modal?.mode === 'edit') && (
        <Modal title={modal.mode === 'add' ? 'Add record' : 'Edit record'} onClose={close}>
          <form onSubmit={save} noValidate>
            {fields.map(([k, label, type, options]) => (
              <FormInput key={k} label={label} type={type === 'money' ? 'number' : type} options={options} error={errors[k]}
                value={modal.item[k]} onChange={(v) => setModal({ ...modal, item: { ...modal.item, [k]: v } })} />
            ))}
            <button className="btn btn-primary w-100">Save record</button>
          </form>
        </Modal>
      )}
    </section>
  )
}
