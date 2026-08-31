export function Input({ label, error, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label ? <span className="text-sm font-medium text-stone-700">{label}</span> : null}
      <input
        className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-[#2c2416] outline-none transition placeholder:text-stone-400 focus:border-[#2f5d50] ${
          error ? 'border-rose-400' : 'border-[#e8ddd0]'
        } ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
    </label>
  )
}

export function Select({ label, error, className = '', children, ...props }) {
  return (
    <label className="block space-y-1.5">
      {label ? <span className="text-sm font-medium text-stone-700">{label}</span> : null}
      <select
        className={`h-11 w-full rounded-xl border bg-white px-3 text-sm text-[#2c2416] outline-none focus:border-[#2f5d50] ${
          error ? 'border-rose-400' : 'border-[#e8ddd0]'
        } ${className}`}
        {...props}
      >
        {children}
      </select>
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
    </label>
  )
}

export function Textarea({ label, error, className = '', ...props }) {
  return (
    <label className="block space-y-1.5">
      {label ? <span className="text-sm font-medium text-stone-700">{label}</span> : null}
      <textarea
        className={`min-h-24 w-full rounded-xl border bg-white px-3 py-2 text-sm text-[#2c2416] outline-none focus:border-[#2f5d50] ${
          error ? 'border-rose-400' : 'border-[#e8ddd0]'
        } ${className}`}
        {...props}
      />
      {error ? <span className="text-xs text-rose-600">{error}</span> : null}
    </label>
  )
}
