export function formatCurrency(value) {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(Number(value) || 0)
}

export function stockStatus(stock) {
  const qty = Number(stock) || 0
  if (qty <= 0) return { label: 'Out of stock' }
  if (qty < 20) return { label: 'Low stock' }
  return { label: 'In stock' }
}
