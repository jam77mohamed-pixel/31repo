import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input, Select, Textarea } from '../../components/ui/Input'
import { ProductImage } from '../../components/ui/ProductImage'
import { Spinner } from '../../components/ui/Spinner'
import { useActivity } from '../../context/ActivityContext'
import { useAuth } from '../../context/AuthContext'
import { useProducts } from '../../context/ProductContext'
import { useToast } from '../../context/ToastContext'
import { hasErrors, validateProduct } from '../../utils/validators'

const EMPTY_FORM = {
  title: '',
  brand: '',
  category: '',
  price: '',
  stock: '',
  discountPercentage: '0',
  description: '',
  thumbnail: '',
}

export function ProductForm() {
  const { id } = useParams()
  const isEdit = Boolean(id)
  const navigate = useNavigate()
  const { categories, openProduct, create, update } = useProducts() //
  const { user } = useAuth()
  const { logActivity } = useActivity()
  const { push } = useToast()
  const [form, setForm] = useState(EMPTY_FORM)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(isEdit)
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    if (!isEdit) return
    let active = true
    openProduct(id)
      .then((product) => {
        if (!active) return
        setForm({
          title: product.title ?? '',
          brand: product.brand ?? '',
          category: product.category ?? '',
          price: product.price ?? '',
          stock: product.stock ?? '',
          discountPercentage: product.discountPercentage ?? 0,
          description: product.description ?? '',
          thumbnail: product.thumbnail ?? '',
        })
      })
      .catch((error) => {
        push(error.message, 'error')
        navigate('/products')
      })
      .finally(() => {
        if (active) setLoading(false)
      })
    return () => {
      active = false
    }
  }, [id, isEdit])

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const onSubmit = async (event) => {
    event.preventDefault()
    const nextErrors = validateProduct(form)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    try {
      if (isEdit) {
        await update(id, form)
        logActivity({
          type: 'update',
          message: `Updated "${form.title}"`,
          actor: user.name,
          role: user.role,
        })
        push('Saved')
      } else {
        const created = await create(form, user)
        logActivity({
          type: 'create',
          message: `Added "${created.title}"`,
          actor: user.name,
          role: user.role,
        })
        push('Listing added')
      }
      navigate('/products')
    } catch (error) {
      push(error.message, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) return <Spinner label="Loading" />

  return (
    <div className="mx-auto max-w-3xl rounded-3xl bg-white p-6 shadow-sm">
      <h2 className="font-display mb-4 text-2xl">{isEdit ? 'Update listing' : 'Sell an item'}</h2>
      <form onSubmit={onSubmit} className="grid gap-4 md:grid-cols-2">
        <Input label="Title" name="title" value={form.title} onChange={onChange} error={errors.title} />
        <Input label="Brand" name="brand" value={form.brand} onChange={onChange} error={errors.brand} />
        <Select label="Category" name="category" value={form.category} onChange={onChange} error={errors.category}>
          <option value="">Select category</option>
          {categories.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </Select>
        <Input
          label="Price"
          name="price"
          type="number"
          min="0"
          value={form.price}
          onChange={onChange}
          error={errors.price}
        />
        <Input label="Stock" name="stock" type="number" min="0" value={form.stock} onChange={onChange} error={errors.stock} />
        <Input
          label="Discount %"
          name="discountPercentage"
          type="number"
          min="0"
          value={form.discountPercentage}
          onChange={onChange}
        />
        <div className="md:col-span-2 flex items-start gap-4">
          <ProductImage src={form.thumbnail} alt="" className="h-20 w-20 rounded-xl" />
          <div className="flex-1">
            <Input label="Image" name="thumbnail" value={form.thumbnail} onChange={onChange} placeholder="https://" />
          </div>
        </div>
        <div className="md:col-span-2">
          <Textarea
            label="Description"
            name="description"
            value={form.description}
            onChange={onChange}
            error={errors.description}
          />
        </div>
        <div className="md:col-span-2 flex justify-end gap-2">
          <Button variant="secondary" onClick={() => navigate('/products')}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting ? 'Saving...' : isEdit ? 'Save' : 'Start selling'}
          </Button>
        </div>
      </form>
    </div>
  )
}
