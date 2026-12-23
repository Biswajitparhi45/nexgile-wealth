import Modal from './Modal'
export default function ConfirmationDialog({ text, onConfirm, onClose }) {
  return (
    <Modal title="Please confirm" onClose={onClose}>
      <p>{text}</p>
      <div className="d-flex justify-content-end gap-2">
        <button className="btn btn-light" onClick={onClose}>Cancel</button>
        <button className="btn btn-danger" onClick={onConfirm}>Confirm</button>
      </div>
    </Modal>
  )
}
