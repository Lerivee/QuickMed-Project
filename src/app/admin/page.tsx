'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Appointment } from '@/lib/types'
import { Users, CalendarCheck, Clock, CircleCheck as CheckCircle2 } from 'lucide-react'
import Link from 'next/link'

export default function AdminDashboard() {
  const { user, profile, loading } = useAuth()
  const [stats, setStats] = useState({ total: 0, pending: 0, confirmed: 0, completed: 0 })
  const [recent, setRecent] = useState<Appointment[]>([])
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    if (!loading && (!user || profile?.role !== 'admin')) router.push('/login')
  }, [loading, user, profile, router])

  useEffect(() => {
    if (profile?.role === 'admin') {
      (async () => {
        const [{ data: all }, { data: recentData }] = await Promise.all([
          supabase.from('appointments').select('status'),
          supabase.from('appointments').select('*, doctors(*), profiles(name)').order('created_at', { ascending: false }).limit(5),
        ])
        const s = { total: 0, pending: 0, confirmed: 0, completed: 0 }
        for (const a of all ?? []) {
          s.total++
          if (a.status === 'pending') s.pending++
          else if (a.status === 'confirmed') s.confirmed++
          else if (a.status === 'completed') s.completed++
        }
        setStats(s)
        setRecent(recentData ?? [])
      })()
    }
  }, [profile, supabase])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-blue-600 px-5 pt-12 pb-8">
        <p className="text-blue-200 text-sm">Admin Panel</p>
        <h1 className="text-white text-2xl font-bold mt-0.5">QuickMed Dashboard</h1>
      </div>

      <div className="px-5 pt-5 space-y-5">
        {/* Stats */}
        <div className="grid grid-cols-2 gap-3">
          <StatCard label="Total" value={stats.total} icon={<CalendarCheck className="w-5 h-5" />} color="blue" />
          <StatCard label="Pending" value={stats.pending} icon={<Clock className="w-5 h-5" />} color="yellow" />
          <StatCard label="Confirmed" value={stats.confirmed} icon={<CheckCircle2 className="w-5 h-5" />} color="green" />
          <StatCard label="Completed" value={stats.completed} icon={<Users className="w-5 h-5" />} color="slate" />
        </div>

        {/* Quick Nav */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { href: '/admin/appointments', label: 'Appointments', icon: '📋' },
            { href: '/admin/queue', label: 'Queue', icon: '🔢' },
            { href: '/admin/doctors', label: 'Doctors', icon: '👨‍⚕️' },
          ].map(item => (
            <Link key={item.href} href={item.href}
              className="bg-white rounded-2xl p-4 text-center border border-slate-100 shadow-sm active:scale-95 transition-transform">
              <div className="text-2xl mb-2">{item.icon}</div>
              <p className="text-xs font-semibold text-slate-700">{item.label}</p>
            </Link>
          ))}
        </div>

        {/* Recent Appointments */}
        <section>
          <h2 className="font-semibold text-slate-900 mb-3">Recent Activity</h2>
          <div className="space-y-2">
            {recent.map(appt => (
              <div key={appt.id} className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-slate-900 text-sm">
                      {(appt as Appointment & { profiles?: { name: string } }).profiles?.name ?? 'Patient'}
                    </p>
                    <p className="text-slate-400 text-xs mt-0.5">{appt.doctors?.name} · {appt.date}</p>
                  </div>
                  <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${
                    appt.status === 'pending' ? 'bg-yellow-50 text-yellow-600' :
                    appt.status === 'confirmed' ? 'bg-green-50 text-green-600' :
                    appt.status === 'completed' ? 'bg-blue-50 text-blue-600' :
                    'bg-red-50 text-red-500'
                  }`}>
                    {appt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
      <BottomNav />
    </div>
  )
}

function StatCard({ label, value, icon, color }: {
  label: string; value: number; icon: React.ReactNode; color: string
}) {
  const colors: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600',
    yellow: 'bg-yellow-50 text-yellow-600',
    green: 'bg-green-50 text-green-600',
    slate: 'bg-slate-100 text-slate-600',
  }
  return (
    <div className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm">
      <div className={`w-9 h-9 rounded-xl flex items-center justify-center mb-3 ${colors[color]}`}>
        {icon}
      </div>
      <p className="text-2xl font-bold text-slate-900">{value}</p>
      <p className="text-slate-400 text-xs mt-0.5">{label}</p>
    </div>
  )
}
