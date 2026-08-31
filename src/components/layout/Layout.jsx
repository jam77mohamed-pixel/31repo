import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { NAV_ITEMS } from '../../constants/permissions'
import { useAuth } from '../../context/AuthContext'
import { usePermissions } from '../../context/PermissionContext'
import { Header } from './Header'

export function Layout() {
  const [open, setOpen] = useState(false)
  const { user } = useAuth()
  const { can } = usePermissions()
  const items = NAV_ITEMS.filter((item) => {
    if (item.adminOnly && user?.role !== 'admin') return false
    return can(item.permission)
  })

  return (
    <div className="min-h-svh bg-[#f4efe6]">
      <Header onMenu={() => setOpen((v) => !v)} />
      {open ? (
        <div className="flex flex-wrap gap-2 border-b border-[#e8ddd0] bg-white px-4 py-3 lg:hidden">
          {items.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `rounded-full px-3 py-1.5 text-sm ${isActive ? 'bg-[#2f5d50] text-white' : 'text-[#2f5d50]'}`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </div>
      ) : null}
      <main className="mx-auto max-w-7xl px-3 py-4 lg:px-8">
        <Outlet />
      </main>
    </div>
  )
}
