const FALLBACK =
  'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=600&q=80'

export function productImage(product) {
  return product?.thumbnail || product?.images?.[0] || FALLBACK
}
