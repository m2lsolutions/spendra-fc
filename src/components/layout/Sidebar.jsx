// src/components/layout/Sidebar.jsx
import { NavLink, useNavigate } from 'react-router-dom'
import {
  LayoutDashboard,
  ArrowLeftRight,
  BarChart3,
  Settings,
  LogOut,
  Wallet,
} from 'lucide-react'
import { Avatar } from '../ui/Avatar'
import { mockUser } from '../../data/mockData'

const navItems = [
  { label: 'Dashboard',    to: '/dashboard',     icon: LayoutDashboard },
  { label: 'Transações',   to: '/transactions',  icon: ArrowLeftRight },
  { label: 'Relatórios',   to: '/reports',       icon: BarChart3 },
  { label: 'Configurações',to: '/settings',      icon: Settings },
]

export function Sidebar() {
  const navigate = useNavigate()

  function handleLogout() {
    navigate('/')
  }

  return (
    <aside className="hidden md:flex flex-col w-64 min-h-screen bg-surface-900 border-r border-white/5 shrink-0">
      {/* Logo */}
      <div className="flex items-center gap-2.5 px-6 py-6 border-b border-white/5">
        <div className="w-8 h-8 rounded-lg bg-brand-500 flex items-center justify-center shadow-glow">
          <Wallet size={16} className="text-white" />
        </div>
        <span className="text-lg font-bold text-white tracking-tight">
          Spendra
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-1">
        {navItems.map(({ label, to, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              isActive ? 'nav-link-active block' : 'nav-link block'
            }
          >
            <Icon size={18} />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      {/* User profile */}
      <div className="px-3 py-4 border-t border-white/5">
        <div className="flex items-center gap-3 px-3 py-3 rounded-xl hover:bg-white/5 transition-colors cursor-pointer">
          <Avatar name={mockUser.name} size="sm" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{mockUser.name}</p>
            <p className="text-xs text-gray-500 truncate">{mockUser.email}</p>
          </div>
          <button
            onClick={handleLogout}
            title="Sair"
            className="text-gray-500 hover:text-red-400 transition-colors ml-1 shrink-0"
          >
            <LogOut size={15} />
          </button>
        </div>
      </div>
    </aside>
  )
}
