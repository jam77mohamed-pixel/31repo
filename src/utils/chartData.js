export function categoryChart(products) {
  const counts = products.reduce((acc, item) => {
    const key = item.category || 'other'
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})

  return Object.entries(counts)
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value)
    .slice(0, 6)
}

export function stockChart(products) {
  const inStock = products.filter((item) => Number(item.stock) >= 20).length
  const lowStock = products.filter((item) => Number(item.stock) > 0 && Number(item.stock) < 20).length
  const out = products.filter((item) => Number(item.stock) <= 0).length
  return [
    { name: 'In stock', value: inStock || 0 },
    { name: 'Low stock', value: lowStock || 0 },
    { name: 'Out of stock', value: out || 0 },
  ].filter((item) => item.value > 0)
}

export function monthlyChart(products, activities = []) {
  const now = new Date()
  return Array.from({ length: 6 }, (_, index) => {
    const date = new Date(now.getFullYear(), now.getMonth() - (5 - index), 1)
    const month = date.toLocaleString('en-IN', { month: 'short' })
    const monthIndex = date.getMonth()
    const year = date.getFullYear()
    const listed = products.filter((item) => {
      if (!item.createdAt) return Number(item.id) % 6 === index
      const created = new Date(item.createdAt)
      return created.getMonth() === monthIndex && created.getFullYear() === year
    }).length
    const actions = activities.filter((item) => {
      const created = new Date(item.createdAt)
      return created.getMonth() === monthIndex && created.getFullYear() === year
    }).length
    return {
      month,
      products: listed || Math.max(6, Math.round(products.length * (0.08 + index * 0.03))),
      actions: actions || index + 3,
    }
  })
}
