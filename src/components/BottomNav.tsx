'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useAuth } from './AuthProvider'
import { Home as HomeIcon, Calendar as CalendarIcon, Clock as History, ClipboardList as ClipboardListIcon, User as UserIcon, ShieldCheck as ShieldCheckIcon } from 'lucide-react'

const patientNav = [
  { href: '/dashboard', label: 'Home', icon: HomeIcon },
  { href: '/book', label: 'Book', icon: CalendarIcon },
  { href: '/history', label: 'History', icon: History },
  { href: '/profile', label: 'Profile', icon: UserIcon },
]

const adminNav = [
  { href: '/admin', label: 'Dashboard', icon: HomeIcon },
  { href: '/admin/appointments', label: 'Appointments', icon: CalendarIcon },
  { href: '/admin/queue', label: 'Queue', icon: ClipboardListIcon },
  { href: '/admin/doctors', label: 'Doctors', icon: ShieldCheckIcon },
  { href: '/admin/profile', label: 'Profile', icon: UserIcon },
]

export function BottomNav() {
  const pathname = usePathname()
  const { profile } = useAuth()
  const navItems = profile?.role === 'admin' ? adminNav : patientNav

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-slate-200 z-50 safe-bottom">
      <div className="flex items-center justify-around h-16 max-w-lg mx-auto px-2">
        {navItems.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== '/dashboard' && href !== '/admin' && pathname.startsWith(href))
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-col items-center gap-1 flex-1 py-2 rounded-xl transition-all ${
                active ? 'text-blue-600' : 'text-slate-400'
              }`}
            >
              <Icon className={`w-5 h-5 ${active ? 'stroke-[2.5]' : ''}`} />
              <span className="text-[10px] font-medium">{label}</span>
            </Link>
          )
        })}
      </div>
    </nav>
  )
}
