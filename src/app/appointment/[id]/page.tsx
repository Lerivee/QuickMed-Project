// 'use client'

// import { useEffect, useState } from 'react'
// import { useParams, useRouter } from 'next/navigation'
// import { useAuth } from '@/components/AuthProvider'
// import { BottomNav } from '@/components/BottomNav'
// import { getSupabaseBrowserClient } from '@/lib/supabase/client'
// import type { Appointment } from '@/lib/types'
// import { formatDate, getStatusColor } from '@/lib/utils'
// import { ChevronLeft, CircleCheck as CheckCircle2, Link2 } from 'lucide-react'
// import Link from 'next/link'
// import Image from 'next/image'

// export default function AppointmentPage() {
//   const { id } = useParams<{ id: string }>()
//   const { user, loading } = useAuth()
//   const [appt, setAppt] = useState<Appointment | null>(null)
//   const [verified, setVerified] = useState<boolean | null>(null)
//   const router = useRouter()
//   const supabase = getSupabaseBrowserClient()

//   useEffect(() => {
//     if (!loading && !user) router.push('/login')
//   }, [loading, user, router])

//   useEffect(() => {
//     if (id && user) {
//       supabase
//         .from('appointments')
//         .select('*, doctors(*)')
//         .eq('id', id)
//         .maybeSingle()
//         .then(({ data }: { data: Appointment | null }) => setAppt(data))
//     }
//   }, [id, user, supabase])

//   useEffect(() => {
//     if (appt?.blockchain_tx_hash) {
//       fetch(`/api/blockchain/verify/${appt.blockchain_tx_hash}`)
//         .then(r => r.json())
//         .then(d => setVerified(d.verified))
//     }
//   }, [appt])

//   if (loading || !appt) return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
//     </div>
//   )

//   return (
//     <div className="min-h-screen bg-slate-50 pb-24">
//       <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
//         <Link href="/history" className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100">
//           <ChevronLeft className="w-5 h-5 text-slate-600" />
//         </Link>
//         <h1 className="font-bold text-slate-900 text-lg">Appointment</h1>
//       </div>

//       <div className="px-5 pt-6 space-y-4">
//         {/* Status Banner */}
//         <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center gap-3">
//           <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
//           <div>
//             <p className="font-semibold text-green-800 text-sm">Appointment Booked!</p>
//             <p className="text-green-600 text-xs mt-0.5">Your slot has been reserved</p>
//           </div>
//         </div>

//         {/* Details Card */}
//         <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
//           <div className="bg-blue-600 p-5">
//             <p className="text-blue-200 text-xs font-medium">Queue Number</p>
//             <p className="text-white text-5xl font-bold mt-1">#{appt.queue_number}</p>
//           </div>
//           <div className="p-5 space-y-4">
//             <DetailRow label="Doctor" value={appt.doctors?.name ?? '—'} />
//             <DetailRow label="Specialization" value={appt.doctors?.specialization ?? '—'} />
//             <DetailRow label="Date" value={formatDate(appt.date)} />
//             <DetailRow label="Time" value={appt.time} />
//             <DetailRow label="Status">
//               <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${getStatusColor(appt.status)}`}>
//                 {appt.status}
//               </span>
//             </DetailRow>
//           </div>
//         </div>

//         {/* QR Code */}
//         {appt.qr_code_data && (
//           <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
//             <h3 className="font-semibold text-slate-900 mb-4 text-sm">Check-in QR Code</h3>
//             <div className="flex justify-center">
//               <Image
//                 src={appt.qr_code_data}
//                 alt="QR Code"
//                 width={200}
//                 height={200}
//                 className="rounded-xl"
//               />
//             </div>
//             <p className="text-center text-xs text-slate-400 mt-3">Show this at the hospital reception</p>
//           </div>
//         )}

//         {/* Blockchain */}
//         <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
//           <div className="flex items-center gap-2 mb-3">
//             <Link2 className="w-4 h-4 text-blue-600" />
//             <h3 className="font-semibold text-slate-900 text-sm">Blockchain Verification</h3>
//           </div>
//           <div className="bg-slate-50 rounded-xl p-3">
//             <p className="text-xs text-slate-500 font-mono break-all">{appt.blockchain_tx_hash}</p>
//           </div>
//           {verified !== null && (
//             <div className={`mt-3 flex items-center gap-2 text-sm font-medium ${verified ? 'text-green-600' : 'text-red-500'}`}>
//               <CheckCircle2 className="w-4 h-4" />
//               {verified ? 'Blockchain Verified ✔' : 'Verification Failed'}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }

// function DetailRow({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
//   return (
//     <div className="flex items-center justify-between">
//       <span className="text-slate-500 text-sm">{label}</span>
//       {children ?? <span className="text-slate-900 text-sm font-medium">{value}</span>}
//     </div>
//   )
// }

'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Appointment } from '@/lib/types'
import { formatDate, getStatusColor } from '@/lib/utils'
import { ChevronLeft, CircleCheck as CheckCircle2, Link2 } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function AppointmentPage() {
  const { id } = useParams<{ id: string }>()
  const { user, loading } = useAuth()
  const [appt, setAppt] = useState<Appointment | null>(null)
  const [verified, setVerified] = useState<boolean | null>(null)
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  useEffect(() => {
    if (id && user) {
      supabase
        .from('appointments')
        .select('*, doctors(*)')
        .eq('id', id)
        .maybeSingle()
        .then(({ data }: { data: Appointment | null }) => setAppt(data))
    }
  }, [id, user, supabase])

  useEffect(() => {
    if (appt?.blockchain_tx_hash) {
      fetch(`/api/blockchain/verify/${appt.blockchain_tx_hash}`)
        .then(r => r.json())
        .then(d => setVerified(d.verified))
    }
  }, [appt])

  if (loading || !appt) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
        <Link href="/history" className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100">
          <ChevronLeft className="w-5 h-5 text-slate-600" />
        </Link>
        <h1 className="font-bold text-slate-900 text-lg">Appointment</h1>
      </div>

      <div className="px-5 pt-6 space-y-4">
        {/* Status Banner */}
        <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center gap-3">
          <CheckCircle2 className="w-6 h-6 text-green-600 flex-shrink-0" />
          <div>
            <p className="font-semibold text-green-800 text-sm">Appointment Booked!</p>
            <p className="text-green-600 text-xs mt-0.5">Your slot has been reserved</p>
          </div>
        </div>

        {/* Details Card */}
        <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
          <div className="bg-blue-600 p-5">
            <p className="text-blue-200 text-xs font-medium">Queue Number</p>
            <p className="text-white text-5xl font-bold mt-1">#{appt.queue_number}</p>
          </div>
          <div className="p-5 space-y-4">
            <DetailRow label="Doctor" value={appt.doctors?.name ?? '—'} />
            <DetailRow label="Specialization" value={appt.doctors?.specialization ?? '—'} />
            <DetailRow label="Date" value={formatDate(appt.date)} />
            <DetailRow label="Time" value={appt.time} />
            <DetailRow label="Status">
              <span className={`text-xs font-semibold px-2.5 py-1 rounded-full capitalize ${getStatusColor(appt.status)}`}>
                {appt.status}
              </span>
            </DetailRow>
          </div>
        </div>

        {/* QR Code */}
        {appt.qr_code_data && (
          <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
            <h3 className="font-semibold text-slate-900 mb-4 text-sm">Check-in QR Code</h3>
            <div className="flex justify-center">
              <Image
                src={appt.qr_code_data}
                alt="QR Code"
                width={200}
                height={200}
                className="rounded-xl"
              />
            </div>
            <p className="text-center text-xs text-slate-400 mt-3">Show this at the hospital reception</p>
          </div>
        )}

        {/* Blockchain */}
        <div className="bg-white rounded-2xl border border-slate-100 p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <Link2 className="w-4 h-4 text-blue-600" />
            <h3 className="font-semibold text-slate-900 text-sm">Blockchain Verification</h3>
          </div>
          <div className="bg-slate-50 rounded-xl p-3">
            <p className="text-xs text-slate-500 font-mono break-all">{appt.blockchain_tx_hash}</p>
          </div>
          {verified !== null && (
            <div className={`mt-3 flex items-center gap-2 text-sm font-medium ${verified ? 'text-green-600' : 'text-red-500'}`}>
              <CheckCircle2 className="w-4 h-4" />
              {verified ? 'Blockchain Verified ✔' : 'Verification Failed'}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function DetailRow({ label, value, children }: { label: string; value?: string; children?: React.ReactNode }) {
  return (
    <div className="flex items-center justify-between">
      <span className="text-slate-500 text-sm">{label}</span>
      {children ?? <span className="text-slate-900 text-sm font-medium">{value}</span>}
    </div>
  )
}
