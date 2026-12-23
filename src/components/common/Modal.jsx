export default function Modal({ title, onClose, children }) {
  return (
    <div className="overlay" onMouseDown={onClose}>
      <div className="panel dialog" role="dialog" aria-modal="true" aria-label={title} onMouseDown={(e) => e.stopPropagation()}>
        <div className="d-flex justify-content-between mb-3">
          <h2 className="h5 mb-0">{title}</h2>
          <button className="btn-close" aria-label="Close" onClick={onClose} />
        </div>
        {children}
      </div>
    </div>
  )
}
