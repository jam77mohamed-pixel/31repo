const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const PASSWORD_PATTERN = /^(?=.*[A-Z])(?=.*\d).{8,}$/

export function validateLogin({ email, password }) {
  const errors = {}
  if (!email?.trim()) errors.email = 'Email is required'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email'
  if (!password) errors.password = 'Password is required'
  return errors
}

export function validateSignup({ name, email, password, confirmPassword, role }) {
  const errors = {}
  if (!name?.trim()) errors.name = 'Name is required'
  else if (name.trim().length < 2) errors.name = 'Name must be at least 2 characters'
  if (!email?.trim()) errors.email = 'Email is required'
  else if (!EMAIL_PATTERN.test(email.trim())) errors.email = 'Enter a valid email'
  if (!password) errors.password = 'Password is required'
  else if (!PASSWORD_PATTERN.test(password)) {
    errors.password = 'Use at least 8 characters, with one capital letter and one number'
  }
  if (!confirmPassword) errors.confirmPassword = 'Confirm your password'
  else if (password !== confirmPassword) errors.confirmPassword = 'Passwords do not match'
  if (!role) errors.role = 'Select an account type'
  return errors
}

export function validateProduct(values) {
  const errors = {}
  if (!values.title?.trim()) errors.title = 'Title is required'
  if (!values.category?.trim()) errors.category = 'Category is required'
  if (!values.brand?.trim()) errors.brand = 'Brand is required'
  if (!values.description?.trim()) errors.description = 'Description is required'
  if (values.price === '' || Number(values.price) <= 0) errors.price = 'Enter a valid price'
  if (values.stock === '' || Number(values.stock) < 0) errors.stock = 'Stock cannot be negative'
  return errors
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0
}
