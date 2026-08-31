import { useState } from 'react'
import { ArrowRight, Briefcase, Shield, Users } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { ROLE_LABELS } from '../../constants/roles'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { useAuth } from '../../context/AuthContext'

const desks = [
  {
    role: 'admin',
    title: 'Admin',
    text: 'Look after the house, staff, and listings.',
    Icon: Shield,
    wrap: 'bg-[#2f5d50] text-[#f4efe6]',
    iconWrap: 'bg-[#24473d]',
    button: 'bg-[#c9a66b] text-[#2c2416]',
  },
  {
    role: 'manager',
    title: 'Manager',
    text: 'Keep the floor moving and the stock tidy.',
    Icon: Briefcase,
    wrap: 'bg-[#c45c26] text-white',
    iconWrap: 'bg-[#a74c1e]',
    button: 'bg-white text-[#c45c26]',
  },
  {
    role: 'employee',
    title: 'Employee',
    text: 'Help guests browse and find a good fit.',
    Icon: Users,
    wrap: 'bg-[#5b4a32] text-[#f4efe6]',
    iconWrap: 'bg-[#473826]',
    button: 'bg-[#dce8e1] text-[#24473d]',
  },
]

export function Login() {
  const { findByEmail } = useAuth()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [error, setError] = useState('')

  function openDesk(role) {
    const found = findByEmail(email)
    if (!email.trim()) {
      navigate(`/login/${role}`)
      return
    }
    if (!found) {
      setError('No account found for this email')
      return
    }
    if (found.role !== role) {
      setError(`This email is for ${ROLE_LABELS[found.role]} login`)
      return
    }
    navigate(`/login/${role}?email=${encodeURIComponent(found.email)}`)
  }

  function continueWithEmail(event) {
    event.preventDefault()
    const found = findByEmail(email)
    if (!found) {
      setError('No account found for this email')
      return
    }
    setError('')
    navigate(`/login/${found.role}?email=${encodeURIComponent(found.email)}`)
  }

  return (
    <div className="relative min-h-svh overflow-hidden bg-[#f4efe6]">
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-[#dce8e1]" />
      <div className="pointer-events-none absolute -right-16 top-24 h-56 w-56 rounded-full bg-[#f3e0c8]" />

      <div className="relative mx-auto flex min-h-svh max-w-5xl flex-col justify-center px-4 py-12">
        <div className="mb-10 text-center">
          <p className="font-display text-4xl text-[#2f5d50]">ShopKart</p>
          <h1 className="font-display mt-4 text-3xl text-[#2c2416] md:text-4xl">Choose your desk</h1>
          <p className="mx-auto mt-3 max-w-md text-stone-600">
            Enter your email, or open the desk that matches your account.
          </p>
        </div>

        <form onSubmit={continueWithEmail} className="mx-auto mb-8 w-full max-w-xl rounded-3xl bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end">
            <div className="flex-1">
              <Input
                label="Email"
                type="email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value)
                  setError('')
                }}
                error={error}
                placeholder="Enter Email"
              />
            </div>
            <Button type="submit" className="sm:mb-0.5">
              Continue
            </Button>
          </div>
        </form>

        <div className="grid gap-5 md:grid-cols-3">
          {desks.map((desk) => (
            <button
              key={desk.role}
              type="button"
              onClick={() => openDesk(desk.role)}
              className={`group relative overflow-hidden rounded-3xl p-6 text-left shadow-md transition hover:-translate-y-1 hover:shadow-xl ${desk.wrap}`}
            >
              <div className={`mb-8 inline-flex rounded-2xl p-3 ${desk.iconWrap}`}>
                <desk.Icon className="h-6 w-6" />
              </div>
              <h2 className="font-display text-2xl">{desk.title}</h2>
              <p className="mt-2 min-h-12 text-sm opacity-90">{desk.text}</p>
              <span className={`mt-8 inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-medium ${desk.button}`}>
                Open login
                <ArrowRight className="h-4 w-4" />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
