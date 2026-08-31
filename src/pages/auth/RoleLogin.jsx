import { useState } from 'react'
import { ArrowLeft, Briefcase, Eye, EyeOff, Shield, Users } from 'lucide-react'
import { Link, Navigate, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { getHomePath } from '../../constants/permissions'
import { ROLE_LABELS } from '../../constants/roles'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useActivity } from '../../context/ActivityContext'
import { useAuth } from '../../context/AuthContext'
import { usePermissions } from '../../context/PermissionContext'
import { useToast } from '../../context/ToastContext'
import { hasErrors, validateLogin } from '../../utils/validators'

const desks = {
  admin: {
    title: 'Admin',
    hello: 'The house is in your care',
    note: 'Sign in to look after the shop.',
    panel: 'bg-[#2f5d50]',
    blob: 'bg-[#c9a66b]/30',
    Icon: Shield,
  },
  manager: {
    title: 'Manager',
    hello: 'The floor is waiting',
    note: 'Sign in to keep stock moving.',
    panel: 'bg-[#c45c26]',
    blob: 'bg-white/20',
    Icon: Briefcase,
  },
  employee: {
    title: 'Employee',
    hello: 'Ready for a quiet shift',
    note: 'Sign in to help guests find a fit.',
    panel: 'bg-[#5b4a32]',
    blob: 'bg-[#dce8e1]/25',
    Icon: Users,
  },
}

export function RoleLogin() {
  const { role } = useParams()
  const desk = desks[role]
  const { login, findByEmail } = useAuth()
  const { logLogin } = useActivity()
  const { rolePermissions } = usePermissions()
  const { push } = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const [params] = useSearchParams()
  const [showPassword, setShowPassword] = useState(false)
  const [form, setForm] = useState({ email: params.get('email') || '', password: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)

  if (!desk) return <Navigate to="/login" replace />

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }))
    setErrors((prev) => ({ ...prev, [event.target.name]: '' }))
  }

  const checkEmail = () => {
    if (!form.email.trim()) return
    const found = findByEmail(form.email)
    if (!found) {
      setErrors((prev) => ({ ...prev, email: 'No account found for this email' }))
      return
    }
    if (found.role !== role) {
      setErrors((prev) => ({ ...prev, email: `This email is for ${ROLE_LABELS[found.role]} login` }))
    }
  }

  const onSubmit = (event) => {
    event.preventDefault()
    const nextErrors = validateLogin(form)
    setErrors(nextErrors)
    if (hasErrors(nextErrors)) return

    setSubmitting(true)
    try {
      const session = login(form.email, form.password, role)
      logLogin(session)
      push(`Welcome, ${session.name}`)
      navigate(location.state?.from || getHomePath(session.role, rolePermissions), { replace: true })
    } catch (error) {
      setErrors({ [error.field || 'password']: error.message })
    } finally {
      setSubmitting(false)
    }
  }

  const Icon = desk.Icon

  return (
    <div className="relative min-h-svh overflow-hidden bg-[#f4efe6]">
      <div className="relative mx-auto flex min-h-svh max-w-4xl items-center px-4 py-10">
        <div className="grid w-full overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-[1.05fr_1fr]">
          <div className={`relative hidden overflow-hidden p-10 text-[#f4efe6] md:block ${desk.panel}`}>
            <div className={`absolute -right-10 -top-10 h-40 w-40 rounded-full ${desk.blob}`} />
            <p className="font-display relative text-2xl">ShopKart</p>
            <div className="relative mt-12 inline-flex rounded-2xl bg-white/15 p-3">
              <Icon className="h-8 w-8" />
            </div>
            <h1 className="font-display relative mt-6 text-4xl">{desk.hello}</h1>
            <p className="relative mt-4 text-sm text-white/85">{desk.note}</p>
          </div>

          <div className="p-8 md:p-10">
            <Link to="/login" className="inline-flex items-center gap-2 text-sm text-stone-500 hover:text-[#2f5d50]">
              <ArrowLeft className="h-4 w-4" />
              All desks
            </Link>
            <h2 className="font-display mt-6 text-3xl">{desk.title} login</h2>
            <form onSubmit={onSubmit} className="mt-8 space-y-4">
              <Input
                label="Email"
                name="email"
                type="email"
                value={form.email}
                onChange={onChange}
                error={errors.email}
                placeholder="Enter Email"
                onBlur={checkEmail}
              />
              <div className="relative">
                <Input
                  label="Password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={onChange}
                  error={errors.password}
                  placeholder="Enter Password"
                />
                <button type="button" onClick={() => setShowPassword((v) => !v)} className="absolute right-3 top-9 text-stone-400">
                  {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              <Button type="submit" className="w-full" disabled={submitting}>
                {submitting ? 'Please wait...' : `Enter as ${desk.title}`}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
