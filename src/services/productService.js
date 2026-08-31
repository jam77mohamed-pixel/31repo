import { apiFetch } from './apiClient'

function remoteId(id) {
  const number = Number(id)
  if (Number.isFinite(number) && number >= 1 && number <= 194) return number
  return 1
}

export const productService = {
  getProducts: () => apiFetch('/products?limit=50', { method: 'GET' }),

  getCategories: () => apiFetch('/products/categories', { method: 'GET' }),


  getProduct: (id) => apiFetch(`/products/${remoteId(id)}`, { method: 'GET' }),

  // POST
  createProduct: (body) =>
    apiFetch('/products/add', {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  updateProduct: (id, body) =>
    apiFetch(`/products/${remoteId(id)}`, {
      method: 'PUT',
      body: JSON.stringify(body),
    }),

  // DELETE
  deleteProduct: (id) =>
    apiFetch(`/products/${remoteId(id)}`, {
      method: 'DELETE',
    }),
}
