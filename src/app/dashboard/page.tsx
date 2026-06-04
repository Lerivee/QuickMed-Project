'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Appointment } from '@/lib/types'
import { formatDate, getStatusColor } from '@/lib/utils'
import { CalendarCheck, ChevronRight, Clock, Plus, Stethoscope } from 'lucide-react'
import Link from 'next/link'

export default function DashboardPage() {
  const { profile, user, loading } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [fetching, setFetching] = useState(true)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    if (!loading && !user) router.push('/login')
    if (!loading && profile?.role === 'admin') router.push('/admin')
  }, [loading, user, profile, router])

  useEffect(() => {
    if (user) {
      (async () => {
        const { data } = await supabase
          .from('appointments')
          .select('*, doctors(*)')
          .eq('user_id', user.id)
          .order('date', { ascending: true })
          .limit(3)
        setAppointments(data ?? [])
        setFetching(false)
      })()
    }
  }, [user, supabase])

  if (loading || fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  const upcoming = appointments.filter(a => a.status !== 'cancelled' && a.status !== 'completed')
  const todayStr = new Date().toISOString().split('T')[0]
  const todayAppts = appointments.filter(a => a.date === todayStr)

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* Header */}
      <div className="bg-blue-600 px-5 pt-12 pb-8">
        <p className="text-blue-200 text-sm">Good {getGreeting()},</p>
        <h1 className="text-white text-2xl font-bold mt-0.5">{profile?.name ?? 'Patient'}</h1>
        <div className="flex gap-3 mt-5">
          <StatCard icon={<CalendarCheck className="w-5 h-5" />} label="Upcoming" value={upcoming.length} />
          <StatCard icon={<Clock className="w-5 h-5" />} label="Today" value={todayAppts.length} />
        </div>
      </div>

      <div className="px-5 pt-6 space-y-6">
        {/* Quick Book */}
        <Link href="/book"
          className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition-transform">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
              <Plus className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="font-semibold text-slate-900 text-sm">Book Appointment</p>
              <p className="text-slate-400 text-xs mt-0.5">Schedule with a doctor</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-300" />
        </Link>

        {/* Upcoming Appointments */}
        <section>
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-semibold text-slate-900">Upcoming</h2>
            <Link href="/history" className="text-blue-600 text-sm font-medium">See all</Link>
          </div>
          {upcoming.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 text-center border border-slate-100">
              <Stethoscope className="w-10 h-10 text-slate-300 mx-auto mb-3" />
              <p className="text-slate-500 text-sm">No upcoming appointments</p>
              <Link href="/book" className="text-blue-600 text-sm font-medium mt-2 inline-block">
                Book your first one
              </Link>
            </div>
          ) : (
            <div className="space-y-3">
              {upcoming.slice(0, 3).map(appt => (
                <Link key={appt.id} href={`/appointment/${appt.id}`}
                  className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition-transform">
                  <div className="flex items-center gap-3">
                    <div className="w-11 h-11 bg-blue-50 rounded-xl flex items-center justify-center">
                      <Stethoscope className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 text-sm">{appt.doctors?.name}</p>
                      <p className="text-slate-400 text-xs mt-0.5">{formatDate(appt.date)} · {appt.time}</p>
                    </div>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize ${getStatusColor(appt.status)}`}>
                      {appt.status}
                    </span>
                    <span className="text-xs text-slate-400">Q#{appt.queue_number}</span>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

function StatCard({ icon, label, value }: { icon: React.ReactNode, label: string, value: number }) {
  return (
    <div className="flex-1 bg-white/20 rounded-2xl p-3">
      <div className="flex items-center gap-2 text-white/80 mb-1">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <p className="text-white text-2xl font-bold">{value}</p>
    </div>
  )
}

function getGreeting() {
  const h = new Date().getHours()
  if (h < 12) return 'morning'
  if (h < 17) return 'afternoon'
  return 'evening'
}
