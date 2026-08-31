export function ConfirmDialog({ open, title, children, confirmLabel = 'Confirm', onCancel, onConfirm }) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c2416]/40 p-4">
      <div className="w-full max-w-sm rounded-2xl bg-white p-5 shadow-xl">
        <h3 className="font-display text-xl">{title}</h3>
        <div className="mt-3 text-sm text-stone-600">{children}</div>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            className="rounded-full border border-[#2f5d50] px-4 py-2 text-sm text-[#2f5d50]"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button type="button" className="rounded-full bg-[#c45c26] px-4 py-2 text-sm text-white" onClick={onConfirm}>
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}
