import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { PERMISSIONS } from '../../constants/permissions'
import { PermissionGate } from '../../components/auth/PermissionGate'
import { Button } from '../../components/ui/Button'
import { ProductImage } from '../../components/ui/ProductImage'
import { Spinner } from '../../components/ui/Spinner'
import { useProducts } from '../../context/ProductContext'
import { formatCurrency, stockStatus } from '../../utils/format'

export function ProductDetails() {
  const { id } = useParams()
  const { openProduct } = useProducts()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let ok = true
    setLoading(true)
    openProduct(id)
      .then((data) => {
        if (ok) setProduct(data)
      })
      .catch((err) => {
        if (ok) setError(err.message)
      })
      .finally(() => {
        if (ok) setLoading(false)
      })
    return () => {
      ok = false
    }
  }, [id])

  if (loading) return <Spinner label="Loading" />
  if (error || !product) {
    return (
      <div className="rounded-2xl bg-white p-6">
        <p>Item not found.</p>
        <Button className="mt-3" onClick={() => navigate('/products')}>
          Back to shop
        </Button>
      </div>
    )
  }

  const status = stockStatus(product.stock)
  const off = Number(product.discountPercentage) || 0
  const mrp = off > 0 ? Math.round(Number(product.price) / (1 - off / 100)) : 0

  return (
    <div className="rounded-3xl bg-white p-5 shadow-sm md:p-8">
      <div className="grid gap-8 md:grid-cols-[360px_1fr]">
        <ProductImage product={product} className="h-80 w-full rounded-2xl" />
        <div>
          <p className="text-sm tracking-wide text-[#c45c26]">{product.brand}</p>
          <h1 className="font-display mt-1 text-3xl">{product.title}</h1>
          <div className="mt-5 flex items-baseline gap-3">
            <p className="font-display text-3xl text-[#2f5d50]">{formatCurrency(product.price)}</p>
            {mrp ? <p className="text-stone-400 line-through">{formatCurrency(mrp)}</p> : null}
          </div>
          <p className="mt-4 text-sm leading-6 text-stone-600">{product.description}</p>
          <p className="mt-3 text-sm">
            {status.label} · {product.stock} left
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => navigate('/products')}>
              Back
            </Button>
            <PermissionGate permission={PERMISSIONS.EDIT_RECORDS}>
              <Link to={`/products/${product.id}/edit`}>
                <Button>Edit</Button>
              </Link>
            </PermissionGate>
          </div>
        </div>
      </div>
    </div>
  )
}
