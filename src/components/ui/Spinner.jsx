export function Spinner({ label = 'Loading' }) {
  return (
    <div className="flex min-h-48 flex-col items-center justify-center gap-3 text-stone-500">
      <div className="h-8 w-8 animate-spin rounded-full border-2 border-[#e8ddd0] border-t-[#2f5d50]" />
      <p className="text-sm">{label}</p>
    </div>
  )
}
