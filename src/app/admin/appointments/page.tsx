'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

import {
  ChevronLeft,
  Filter,
  CalendarDays,
  Clock3,
  User2,
  Stethoscope,
  Hash,
  CheckCircle2,
  XCircle,
} from 'lucide-react'

type Appointment = {
  id: string
  status: string
  date: string
  time: string
  queue_number: number
  blockchain_tx_hash: string | null

  doctors: {
    name: string
    specialization: string
  } | null

  profiles: {
    name: string
  } | null
}

const STATUSES = [
  'all',
  'pending',
  'confirmed',
  'completed',
  'cancelled',
]

export default function AdminAppointmentsPage() {
  const { user, profile, loading } =
    useAuth()

  const router = useRouter()

  const supabase = getSupabaseBrowserClient()

  const [appointments, setAppointments] =
    useState<Appointment[]>([])

  const [filter, setFilter] =
    useState('all')

  const [fetching, setFetching] =
    useState(true)

  useEffect(() => {
    if (
      !loading &&
      (!user || profile?.role !== 'admin')
    ) {
      router.push('/login')
    }
  }, [loading, user, profile, router])

  const fetchAppointments = async () => {
    setFetching(true)

    try {
      let query = supabase
        .from('appointments')
        .select(`
          *,
          doctors (
            name,
            specialization
          ),
          profiles (
            name
          )
        `)
        .order('created_at', {
          ascending: false,
        })

      if (filter !== 'all') {
        query = query.eq('status', filter)
      }

      const { data, error } =
        await query

      if (error) {
        console.error(error)
        setAppointments([])
        return
      }

      setAppointments(data ?? [])
    } catch (err) {
      console.error(err)
      setAppointments([])
    } finally {
      setFetching(false)
    }
  }

  useEffect(() => {
    if (profile?.role === 'admin') {
      fetchAppointments()
    }

    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [profile, filter])

  const updateStatus = async (
    id: string,
    status: string
  ) => {
    const { error } = await supabase
      .from('appointments')
      .update({ status })
      .eq('id', id)

    if (!error) {
      fetchAppointments()
    }
  }

  const getStatusStyle = (
    status: string
  ) => {
    switch (status) {
      case 'confirmed':
        return 'bg-green-50 text-green-700 border border-green-100'

      case 'completed':
        return 'bg-blue-50 text-blue-700 border border-blue-100'

      case 'cancelled':
        return 'bg-red-50 text-red-700 border border-red-100'

      default:
        return 'bg-amber-50 text-amber-700 border border-amber-100'
    }
  }

  if (loading || fetching) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      {/* HEADER */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
        <Link
          href="/admin"
          className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center"
        >
          <ChevronLeft className="w-5 h-5 text-slate-700" />
        </Link>

        <div className="flex-1">
          <h1 className="font-bold text-slate-900 text-lg">
            Appointments
          </h1>

          <p className="text-xs text-slate-500 mt-1">
            Manage hospital bookings
          </p>
        </div>
      </div>

      {/* FILTERS */}
      <div className="px-5 pt-4 flex gap-2 overflow-x-auto no-scrollbar">
        {STATUSES.map(status => (
          <button
            key={status}
            onClick={() =>
              setFilter(status)
            }
            className={`px-4 py-2 rounded-full text-xs font-semibold capitalize transition-all whitespace-nowrap ${
              filter === status
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-600'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* APPOINTMENTS */}
      <div className="px-5 pt-5 space-y-4">
        {appointments.length === 0 ? (
          <div className="bg-white rounded-3xl border border-slate-100 p-10 text-center">
            <Filter className="w-10 h-10 text-slate-300 mx-auto mb-4" />

            <h3 className="font-bold text-slate-900 text-lg">
              No Appointments Found
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              No patient appointments available.
            </p>
          </div>
        ) : (
          appointments.map(appt => (
            <div
              key={appt.id}
              className="bg-white rounded-3xl border border-slate-100 p-5 shadow-sm"
            >
              {/* TOP */}
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                    <User2 className="w-4 h-4 text-blue-600" />

                    {appt.profiles?.name ??
                      'Patient'}
                  </h3>

                  <p className="text-sm text-blue-600 font-medium mt-1 flex items-center gap-2">
                    <Stethoscope className="w-4 h-4" />

                    {appt.doctors?.name ??
                      'Unknown Doctor'}
                  </p>

                  <p className="text-xs text-slate-500 mt-1">
                    {appt.doctors
                      ?.specialization ??
                      'No specialization'}
                  </p>
                </div>

                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold capitalize ${getStatusStyle(
                    appt.status
                  )}`}
                >
                  {appt.status}
                </span>
              </div>

              {/* DETAILS */}
              <div className="mt-5 grid grid-cols-1 gap-3">
                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <CalendarDays className="w-4 h-4 text-slate-400" />

                  {appt.date}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Clock3 className="w-4 h-4 text-slate-400" />

                  {appt.time}
                </div>

                <div className="flex items-center gap-3 text-sm text-slate-600">
                  <Hash className="w-4 h-4 text-slate-400" />

                  Queue #{appt.queue_number}
                </div>
              </div>

              {/* BLOCKCHAIN HASH */}
              <div className="mt-5 bg-slate-50 border border-slate-100 rounded-2xl p-3">
                <p className="text-[11px] font-mono text-slate-500 break-all">
                  {appt.blockchain_tx_hash ??
                    'No blockchain hash'}
                </p>
              </div>

              {/* ACTIONS */}
              <div className="flex gap-2 mt-5">
                {appt.status ===
                  'pending' && (
                  <button
                    onClick={() =>
                      updateStatus(
                        appt.id,
                        'confirmed'
                      )
                    }
                    className="flex-1 bg-green-600 hover:bg-green-700 text-white text-sm font-semibold py-3 rounded-2xl transition"
                  >
                    Confirm
                  </button>
                )}

                {appt.status ===
                  'confirmed' && (
                  <button
                    onClick={() =>
                      updateStatus(
                        appt.id,
                        'completed'
                      )
                    }
                    className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold py-3 rounded-2xl transition"
                  >
                    Complete
                  </button>
                )}

                {(appt.status ===
                  'pending' ||
                  appt.status ===
                    'confirmed') && (
                  <button
                    onClick={() =>
                      updateStatus(
                        appt.id,
                        'cancelled'
                      )
                    }
                    className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 text-sm font-semibold py-3 rounded-2xl border border-red-100 transition"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      <BottomNav />
    </div>
  )
}
