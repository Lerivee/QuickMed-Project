'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Appointment } from '@/lib/types'
import { formatDate, getStatusColor } from '@/lib/utils'
import { ClipboardList, Stethoscope } from 'lucide-react'
import Link from 'next/link'

export default function HistoryPage() {
  const { user, loading } = useAuth()
  const [appointments, setAppointments] = useState<Appointment[]>([])
  const [fetching, setFetching] = useState(true)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  useEffect(() => {
    if (user) {
      (async () => {
        const { data } = await supabase
          .from('appointments')
          .select('*, doctors(*)')
          .eq('user_id', user.id)
          .order('date', { ascending: false })
        setAppointments(data ?? [])
        setFetching(false)
      })()
    }
  }, [user, supabase])

  if (loading || fetching) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4">
        <h1 className="font-bold text-slate-900 text-xl">Appointment History</h1>
        <p className="text-slate-400 text-sm mt-1">{appointments.length} total appointments</p>
      </div>

      <div className="px-5 pt-5 space-y-3">
        {appointments.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-100">
            <ClipboardList className="w-10 h-10 text-slate-300 mx-auto mb-3" />
            <p className="text-slate-500 text-sm">No appointments yet</p>
            <Link href="/book" className="text-blue-600 text-sm font-medium mt-2 inline-block">
              Book your first appointment
            </Link>
          </div>
        ) : (
          appointments.map(appt => (
            <Link key={appt.id} href={`/appointment/${appt.id}`}
              className="flex items-center justify-between bg-white rounded-2xl p-4 shadow-sm border border-slate-100 active:scale-[0.98] transition-transform">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-blue-50 rounded-xl flex flex-col items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 text-xs font-bold">{appt.date.split('-')[2]}</span>
                  <span className="text-blue-400 text-[9px] uppercase">
                    {new Date(appt.date).toLocaleString('default', { month: 'short' })}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-slate-900 text-sm">{appt.doctors?.name}</p>
                  <p className="text-slate-400 text-xs mt-0.5">{appt.time} · Queue #{appt.queue_number}</p>
                </div>
              </div>
              <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${getStatusColor(appt.status)}`}>
                {appt.status}
              </span>
            </Link>
          ))
        )}
      </div>
      <BottomNav />
    </div>
  )
}
