'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Appointment, Doctor } from '@/lib/types'
import { ChevronLeft } from 'lucide-react'
import Link from 'next/link'

interface QueueGroup {
  doctor: Doctor
  appointments: Appointment[]
}

export default function AdminQueuePage() {
  const { user, profile, loading } = useAuth()
  const [queue, setQueue] = useState<QueueGroup[]>([])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    if (!loading && (!user || profile?.role !== 'admin')) router.push('/login')
  }, [loading, user, profile, router])

  useEffect(() => {
    if (profile?.role === 'admin') {
      supabase
        .from('appointments')
        .select('*, doctors(*)')
        .eq('date', selectedDate)
        .neq('status', 'cancelled')
        .order('queue_number')
        .then(({ data }: { data: (Appointment & { doctors: Doctor | null })[] | null }) => {
          const grouped = new Map<string, QueueGroup>()
          for (const appt of data ?? []) {
            if (!appt.doctors) continue
            if (!grouped.has(appt.doctor_id)) {
              grouped.set(appt.doctor_id, { doctor: appt.doctors, appointments: [] })
            }
            grouped.get(appt.doctor_id)!.appointments.push(appt)
          }
          setQueue(Array.from(grouped.values()))
        })
    }
  }, [profile, selectedDate, supabase])

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
        <Link href="/admin" className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100">
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <h1 className="font-bold text-slate-900 text-lg">Queue Management</h1>
      </div>

      <div className="px-5 pt-5 space-y-5">
        <input
          type="date"
          value={selectedDate}
          onChange={e => setSelectedDate(e.target.value)}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 text-sm"
        />

        {queue.length === 0 ? (
          <div className="bg-white rounded-2xl p-10 text-center border border-slate-100">
            <p className="text-slate-500 text-sm">No appointments scheduled for this date</p>
          </div>
        ) : (
          queue.map(({ doctor, appointments }) => (
            <div key={doctor.id} className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
              <div className="bg-blue-600 p-4">
                <p className="text-white font-semibold text-sm">{doctor.name}</p>
                <p className="text-blue-200 text-xs mt-0.5">{doctor.specialization}</p>
                <span className="mt-2 inline-block bg-white/20 text-white text-xs px-2.5 py-0.5 rounded-full">
                  {appointments.length} patient{appointments.length !== 1 ? 's' : ''}
                </span>
              </div>
              <div className="divide-y divide-slate-50">
                {appointments.map(appt => (
                  <div key={appt.id} className="flex items-center gap-4 px-4 py-3">
                    <div className="w-10 h-10 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 font-bold text-sm">#{appt.queue_number}</span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-slate-900 text-sm font-medium">{appt.time}</p>
                      <p className="text-slate-400 text-xs font-mono mt-0.5 truncate">{appt.blockchain_tx_hash}</p>
                    </div>
                    <span className={`text-xs font-medium px-2 py-0.5 rounded-full capitalize flex-shrink-0 ${
                      appt.status === 'pending' ? 'bg-yellow-50 text-yellow-600' :
                      appt.status === 'confirmed' ? 'bg-green-50 text-green-600' :
                      'bg-blue-50 text-blue-600'
                    }`}>
                      {appt.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          ))
        )}
      </div>
      <BottomNav />
    </div>
  )
}
