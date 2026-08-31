import { useState } from 'react'
import { productImage } from '../../utils/productImage'

const FALLBACK =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80'

export function ProductImage({ product, src, alt = '', className = '' }) {
  const [failed, setFailed] = useState(false)
  const url = failed ? FALLBACK : src || productImage(product)

  return (
    <img
      src={url}
      alt={alt || product?.title || 'Product'}
      className={`bg-white object-contain ${className}`}
      onError={() => setFailed(true)}
    />
  )
}
