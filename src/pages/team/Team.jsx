import { useState } from 'react'
import { creatableRoles, ROLE_LABELS } from '../../constants/roles'
import { Button } from '../../components/ui/Button'
import { Input, Select } from '../../components/ui/Input'
import { useActivity } from '../../context/ActivityContext'
import { useAuth } from '../../context/AuthContext'
import { useToast } from '../../context/ToastContext'
import { hasErrors, validateSignup } from '../../utils/validators'

export function Team() {
  const { user, users, createAccount } = useAuth()
  const { logActivity } = useActivity()
  const { push } = useToast()
  const options = creatableRoles(user.role)
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: options[0]?.value || 'employee',
  })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateSignup(form)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    try {
      const created = createAccount(form, user)
      logActivity({
        type: 'signup',
        message: `${user.name} added ${created.name} as ${ROLE_LABELS[created.role]}`,
        actor: user.name,
        role: user.role,
      })
      push(`${created.name} added`)
      setForm({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: options[0]?.value || 'employee',
      })
      setErrors({})
    } catch (error) {
      setErrors({ email: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-[360px_1fr]">
      <div className="rounded-2xl bg-white p-6 shadow-sm">
        <h2 className="font-display text-2xl">Add to the house</h2>
        <p className="mt-2 text-sm text-stone-500">Only Admin can add another Admin, a Manager, or an Employee.</p>
        <form onSubmit={onSubmit} className="mt-5 space-y-4">
          <Input label="Name" name="name" value={form.name} onChange={onChange} error={errors.name} />
          <Input label="Email" name="email" type="email" value={form.email} onChange={onChange} error={errors.email} />
          <Input
            label="Password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            value={form.password}
            onChange={onChange}
            error={errors.password}
          />
          <Input
            label="Confirm password"
            name="confirmPassword"
            type={showPassword ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={onChange}
            error={errors.confirmPassword}
          />
          <Select label="Account type" name="role" value={form.role} onChange={onChange} error={errors.role}>
            {options.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </Select>
          <button type="button" className="text-xs text-[#2f5d50]" onClick={() => setShowPassword((v) => !v)}>
            {showPassword ? 'Hide passwords' : 'Show passwords'}
          </button>
          <Button type="submit" className="w-full" disabled={submitting}>
            {submitting ? 'Please wait...' : 'Add account'}
          </Button>
        </form>
      </div>
      <div className="rounded-2xl bg-white shadow-sm">
        <h3 className="font-display border-b border-[#eee4d7] px-5 py-4 text-xl">People in the house</h3>
        {users.map((item) => (
          <div key={item.id} className="flex items-center justify-between border-b border-[#eee4d7] px-5 py-3">
            <div>
              <p className="font-medium">{item.name}</p>
              <p className="text-sm text-stone-500">{item.email}</p>
            </div>
            <span className="rounded-full bg-[#dce8e1] px-3 py-1 text-xs text-[#2f5d50]">{ROLE_LABELS[item.role]}</span>
          </div>
        ))}
      </div>
    </div>
  )
}
