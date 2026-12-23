export default function Pagination({ page, pages, onChange }) {
  return (
    <div className="d-flex justify-content-end align-items-center gap-2 mt-3">
      <button className="btn btn-sm btn-outline-secondary" disabled={page === 1} onClick={() => onChange(page - 1)}>Previous</button>
      <span className="small">Page {page} of {pages}</span>
      <button className="btn btn-sm btn-outline-secondary" disabled={page === pages} onClick={() => onChange(page + 1)}>Next</button>
    </div>
  )
}
