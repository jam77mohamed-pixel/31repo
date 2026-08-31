import { Menu } from 'lucide-react'
import { NavLink, useNavigate } from 'react-router-dom'
import { NAV_ITEMS } from '../../constants/permissions'
import { useAuth } from '../../context/AuthContext'
import { usePermissions } from '../../context/PermissionContext'

export function Header({ onMenu }) {
  const { user, logout } = useAuth()
  const { can } = usePermissions()
  const navigate = useNavigate()

  const items = NAV_ITEMS.filter((item) => {
    if (item.adminOnly && user?.role !== 'admin') return false
    return can(item.permission)
  })

  return (
    <header className="sticky top-0 z-30 border-b border-[#e8ddd0] bg-[#faf7f2]/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center gap-3 px-3 py-3 lg:px-8">
        <button type="button" className="text-[#2f5d50] lg:hidden" onClick={onMenu} aria-label="Menu">
          <Menu className="h-6 w-6" />
        </button>
        <button type="button" onClick={() => navigate('/dashboard')} className="shrink-0 text-left">
          <p className="font-display text-2xl text-[#2f5d50]">ShopKart</p>
          <p className="hidden text-[11px] tracking-wide text-[#c45c26] sm:block">House staff</p>
        </button>
        <nav className="ml-6 hidden gap-2 lg:flex">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `rounded-full px-4 py-1.5 text-sm ${
                  isActive ? 'bg-[#2f5d50] text-white' : 'text-[#2f5d50] hover:bg-[#eef5f2]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 text-sm">
          <span className="hidden text-stone-600 sm:inline">Hello, {user?.name?.split(' ')[0]}</span>
          <button type="button" onClick={logout} className="rounded-full bg-[#2f5d50] px-4 py-1.5 text-white">
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
