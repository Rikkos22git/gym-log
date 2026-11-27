import { Sheet } from './Sheet'

/** Action-sheet style confirmation: destructive choice first, Cancel last. */
export function ConfirmSheet({
  open,
  title,
  message,
  confirmLabel,
  onConfirm,
  onCancel,
}: {
  open: boolean
  title: string
  message?: string
  confirmLabel: string
  onConfirm: () => void
  onCancel: () => void
}) {
  return (
    <Sheet open={open} onClose={onCancel} title={title}>
      <div className="confirm">
        {message && <p className="confirm-message">{message}</p>}
        <button type="button" className="btn btn-destructive btn-block" onClick={onConfirm}>
          {confirmLabel}
        </button>
        <button type="button" className="btn btn-secondary btn-block" onClick={onCancel} data-autofocus>
          Cancel
        </button>
      </div>
    </Sheet>
  )
}
