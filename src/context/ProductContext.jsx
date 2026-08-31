import { createContext, useContext, useEffect, useState } from 'react'
import { productService } from '../services/productService'
import { STORAGE_KEYS, readStorage, writeStorage } from '../utils/storage'

const ProductContext = createContext(null)

function buildProductPayload(form) {
  return {
    title: form.title.trim(),
    description: form.description.trim(),
    brand: form.brand.trim(),
    category: form.category.trim(),
    price: Number(form.price),
    stock: Number(form.stock),
    discountPercentage: Number(form.discountPercentage) || 0,
  }
}

function mergeList(fromApi, extra) {
  const deleted = extra.deleted || []
  const updated = extra.updated || {}
  const created = extra.created || []
  const apiRows = fromApi
    .filter((p) => !deleted.includes(p.id))
    .map((p) => (updated[p.id] ? { ...p, ...updated[p.id] } : p))
  const localRows = created.filter((p) => !deleted.includes(p.id) && !deleted.includes(String(p.id)))
  return [...localRows, ...apiRows]
}

export function ProductProvider({ children }) {
  const [apiList, setApiList] = useState([])
  const [categories, setCategories] = useState([])
  const [extra, setExtra] = useState(() =>
    readStorage(STORAGE_KEYS.PRODUCT_OVERLAY, { created: [], updated: {}, deleted: [] }),
  )
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    writeStorage(STORAGE_KEYS.PRODUCT_OVERLAY, extra)
  }, [extra])

  // GET
  const refreshProducts = async () => {
    setLoading(true)
    setError('')
    try {
      const [data, cats] = await Promise.all([
        productService.getProducts(),
        productService.getCategories(),
      ])
      const list = data.products || []
      setApiList(
        list.map((item) => ({
          ...item,
          price: Math.round(Number(item.price) * 83),
        })),
      )
      setCategories(cats.map((c) => (typeof c === 'string' ? c : c.slug || c.name)))
    } catch (err) {
      setError(err.message || 'Failed to fetch products')
      setApiList([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    refreshProducts()
  }, [])

  const products = mergeList(apiList, extra)

  // GET
  async function openProduct(id) {
    const found = products.find((p) => String(p.id) === String(id))
    if (found) return found

    setLoading(true)
    try {
      const remote = await productService.getProduct(id)
      return { ...remote, price: Math.round(Number(remote.price) * 83) }
    } catch (err) {
      throw new Error('Item not found.')
    } finally {
      setLoading(false)
    }
  }

  // POST
  async function create(form, actor) {
    const body = buildProductPayload(form)
    const data = await productService.createProduct(body)
    const row = {
      ...body,
      id: `local-${data?.id || 'product'}-${Date.now()}`,
      thumbnail: form.thumbnail?.trim() || '',
      createdAt: new Date().toISOString(),
      createdBy: actor?.name || '',
    }
    setExtra((prev) => ({ ...prev, created: [row, ...prev.created] }))
    return row
  }

  // PUT
  async function update(id, form) {
    const body = buildProductPayload(form)
    await productService.updateProduct(id, body)
    const next = {
      ...body,
      id: Number(id) || id,
      thumbnail: form.thumbnail?.trim() || '',
      updatedAt: new Date().toISOString(),
    }
    setExtra((prev) => ({
      ...prev,
      updated: { ...prev.updated, [next.id]: { ...(prev.updated[next.id] || {}), ...next } },
      created: prev.created.map((p) => (String(p.id) === String(id) ? { ...p, ...next } : p)),
    }))
    return next
  }

  // DELETE
  async function remove(id) {
    await productService.deleteProduct(id)
    const key = Number(id) || id
    setExtra((prev) => ({
      ...prev,
      deleted: [...new Set([...prev.deleted, key])],
      created: prev.created.filter((p) => String(p.id) !== String(id)),
    }))
  }

  return (
    <ProductContext.Provider
      value={{
        products,
        categories,
        loading,
        error,
        refreshProducts,
        openProduct,
        create,
        update,
        remove,
      }}
    >
      {children}
    </ProductContext.Provider>
  )
}

export function useProducts() {
  const ctx = useContext(ProductContext)
  if (!ctx) throw new Error('useProducts must be used within ProductProvider')
  return ctx
}
