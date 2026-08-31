import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { PERMISSIONS } from '../../constants/permissions'
import { PermissionGate } from '../../components/auth/PermissionGate'
import { ConfirmDialog } from '../../components/common/ConfirmDialog'
import { Button } from '../../components/ui/Button'
import { Select } from '../../components/ui/Input'
import { ProductImage } from '../../components/ui/ProductImage'
import { Spinner } from '../../components/ui/Spinner'
import { useActivity } from '../../context/ActivityContext'
import { useAuth } from '../../context/AuthContext'
import { useProducts } from '../../context/ProductContext'
import { useToast } from '../../context/ToastContext'
import { formatCurrency } from '../../utils/format'

export function ProductList() {
  const { products, categories, loading, error, remove } = useProducts() //
  const { user } = useAuth()
  const { logActivity } = useActivity()
  const { push } = useToast()
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [sort, setSort] = useState('title')
  const [page, setPage] = useState(1)
  const [pending, setPending] = useState(null)
  const pageSize = 12

  const list = products
    .filter((p) => {
      const q = query.toLowerCase()
      const matchName = !q || p.title?.toLowerCase().includes(q) || p.brand?.toLowerCase().includes(q)
      const matchCat = category === 'all' || p.category === category
      return matchName && matchCat
    })
    .sort((a, b) => {
      if (sort === 'price') return Number(a.price) - Number(b.price)
      if (sort === 'stock') return Number(a.stock) - Number(b.stock)
      return String(a.title).localeCompare(String(b.title))
    })

  const totalPages = Math.max(1, Math.ceil(list.length / pageSize))
  const current = Math.min(page, totalPages)
  const rows = list.slice((current - 1) * pageSize, current * pageSize)

  async function removeItem() {
    if (!pending) return
    try {
      await remove(pending.id)
      logActivity({
        type: 'delete',
        message: `${user.name} removed ${pending.title}`,
        actor: user.name,
        role: user.role,
      })
      push('Item removed')
      setPending(null)
    } catch (err) {
      push(err.message, 'error')
    }
  }

  if (loading) return <Spinner label="Loading" />
  if (error) return <p className="p-6">Could not load shop.</p>

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3 shadow-sm">
        <input
          placeholder="Search products"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          className="h-10 min-w-[180px] flex-1 rounded-full border border-[#e8ddd0] px-4 text-sm outline-none focus:border-[#2f5d50]"
        />
        <div className="w-48">
          <Select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value)
              setPage(1)
            }}
          >
            <option value="all">All categories</option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </Select>
        </div>
        <div className="w-40">
          <Select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option value="title">Name</option>
            <option value="price">Price</option>
            <option value="stock">Stock</option>
          </Select>
        </div>
        <PermissionGate permission={PERMISSIONS.CREATE_RECORDS}>
          <Button onClick={() => navigate('/products/new')}>Sell</Button>
        </PermissionGate>
      </div>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
        {rows.map((item) => {
          const off = Number(item.discountPercentage) || 0
          const mrp = off > 0 ? Math.round(Number(item.price) / (1 - off / 100)) : 0
          return (
            <div key={item.id} className="relative rounded-2xl bg-white p-3 shadow-sm hover:shadow-md">
              {off > 0 ? (
                <span className="absolute left-2 top-2 z-10 rounded-full bg-[#c45c26] px-2 py-0.5 text-[10px] font-medium text-white">
                  {Math.round(off)}% off
                </span>
              ) : null}
              <Link to={`/products/${item.id}`}>
                <ProductImage product={item} className="mx-auto h-40 w-full rounded-xl" />
                <p className="mt-2 line-clamp-2 h-10 text-sm">{item.title}</p>
                <p className="mt-1 text-lg font-medium text-[#2f5d50]">{formatCurrency(item.price)}</p>
                {mrp ? <p className="text-xs text-stone-400 line-through">{formatCurrency(mrp)}</p> : null}
              </Link>
              <div className="mt-2 flex flex-wrap gap-2 text-xs">
                <PermissionGate permission={PERMISSIONS.EDIT_RECORDS}>
                  <Link to={`/products/${item.id}/edit`} className="text-[#2f5d50]">
                    Edit
                  </Link>
                </PermissionGate>
                <PermissionGate permission={PERMISSIONS.DELETE_RECORDS}>
                  <button type="button" className="text-red-600" onClick={() => setPending(item)}>
                    Remove
                  </button>
                </PermissionGate>
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex items-center justify-center gap-3">
        <Button variant="secondary" size="sm" disabled={current === 1} onClick={() => setPage(current - 1)}>
          Prev
        </Button>
        <span className="text-sm">
          {current} / {totalPages}
        </span>
        <Button variant="secondary" size="sm" disabled={current === totalPages} onClick={() => setPage(current + 1)}>
          Next
        </Button>
      </div>

      <ConfirmDialog
        open={Boolean(pending)}
        title="Remove item"
        confirmLabel="Remove"
        onCancel={() => setPending(null)}
        onConfirm={removeItem}
      >
        Remove “{pending?.title}”?
      </ConfirmDialog>
    </div>
  )
}
