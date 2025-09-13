import React from 'react'
import { NavLink } from 'react-router-dom'
import { 
  LayoutDashboard,
  Package,
  CreditCard,
  RefreshCw,
  BarChart3,
  Settings,
  LogOut,
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navigation = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'Products', href: '/products', icon: Package },
  { name: 'Payments', href: '/payments', icon: CreditCard },
  { name: 'Subscriptions', href: '/subscriptions', icon: RefreshCw },
  { name: 'Analytics', href: '/analytics', icon: BarChart3 },
  { name: 'Settings', href: '/settings', icon: Settings },
]

export default function Sidebar() {
  const { logout } = useApp()

  return (
    <div className="w-64 bg-surface shadow-lg flex flex-col">
      <div className="p-6">
        <h1 className="text-2xl font-bold text-primary">CreatorFlow</h1>
        <p className="text-sm text-muted mt-1">Streamline Your Business</p>
      </div>

      <nav className="flex-1 px-4 space-y-2">
        {navigation.map((item) => (
          <NavLink
            key={item.name}
            to={item.href}
            end={item.href === '/'}
            className={({ isActive }) =>
              `flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-primary text-white shadow-md'
                  : 'text-text hover:bg-gray-100'
              }`
            }
          >
            <item.icon className="mr-3 h-5 w-5" />
            {item.name}
          </NavLink>
        ))}
      </nav>

      <div className="p-4">
        <button
          onClick={logout}
          className="flex items-center w-full px-4 py-3 text-sm font-medium text-red-600 hover:bg-red-50 rounded-lg transition-colors"
        >
          <LogOut className="mr-3 h-5 w-5" />
          Logout
        </button>
      </div>
    </div>
  )
}