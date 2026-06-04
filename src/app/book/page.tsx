// // 'use client'

// // import { useEffect, useState } from 'react'
// // import { useRouter } from 'next/navigation'
// // import { useAuth } from '@/components/AuthProvider'
// // import { BottomNav } from '@/components/BottomNav'
// // import { getSupabaseBrowserClient } from '@/lib/supabase/client'
// // import type { Doctor } from '@/lib/types'
// // import { TIME_SLOTS } from '@/lib/utils'
// // import { ChevronLeft, Loader as Loader2, Stethoscope, ChevronDown } from 'lucide-react'
// // import Link from 'next/link'

// // export default function BookPage() {
// //   const { user, loading } = useAuth()
// //   const [doctors, setDoctors] = useState<Doctor[]>([])
// //   const [doctorId, setDoctorId] = useState('')
// //   const [date, setDate] = useState('')
// //   const [time, setTime] = useState('')
// //   const [submitting, setSubmitting] = useState(false)
// //   const [error, setError] = useState('')
// //   const router = useRouter()
// //   const supabase = getSupabaseBrowserClient()

// //   useEffect(() => {
// //     if (!loading && !user) router.push('/login')
// //   }, [loading, user, router])

// //   useEffect(() => {
// //     supabase.from('doctors').select('*').order('name').then(({ data }: { data: Doctor[] | null }) => setDoctors(data ?? []))
// //   }, [supabase])

// //   const today = new Date().toISOString().split('T')[0]

// //   const handleSubmit = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setSubmitting(true)
// //     setError('')

// //     const res = await fetch('/api/appointments', {
// //       method: 'POST',
// //       headers: { 'Content-Type': 'application/json' },
// //       body: JSON.stringify({ doctor_id: doctorId, date, time }),
// //     })

// //     const data = await res.json()
// //     if (!res.ok) {
// //       setError(data.error ?? 'Failed to book appointment')
// //       setSubmitting(false)
// //       return
// //     }

// //     router.push(`/appointment/${data.id}`)
// //   }

// //   if (loading) return (
// //     <div className="min-h-screen flex items-center justify-center">
// //       <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
// //     </div>
// //   )

// //   return (
// //     <div className="min-h-screen bg-slate-50 pb-24">
// //       {/* Header */}
// //       <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
// //         <Link href="/dashboard" className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100">
// //           <ChevronLeft className="w-5 h-5 text-slate-600" />
// //         </Link>
// //         <h1 className="font-bold text-slate-900 text-lg">Book Appointment</h1>
// //       </div>

// //       <div className="px-5 pt-6">
// //         <form onSubmit={handleSubmit} className="space-y-5">
// //           {error && (
// //             <div className="bg-red-50 text-red-600 text-sm rounded-xl px-4 py-3">{error}</div>
// //           )}

// //           {/* Doctor Selection */}
// //           <div>
// //             <label className="block text-sm font-semibold text-slate-700 mb-2">Select Doctor</label>
// //             <div className="space-y-2">
// //               {doctors.map(doc => (
// //                 <button
// //                   key={doc.id}
// //                   type="button"
// //                   onClick={() => setDoctorId(doc.id)}
// //                   className={`w-full flex items-center gap-3 p-4 rounded-2xl border transition-all text-left ${
// //                     doctorId === doc.id
// //                       ? 'border-blue-500 bg-blue-50'
// //                       : 'border-slate-200 bg-white'
// //                   }`}
// //                 >
// //                   <div className={`w-11 h-11 rounded-xl flex items-center justify-center flex-shrink-0 ${
// //                     doctorId === doc.id ? 'bg-blue-600' : 'bg-slate-100'
// //                   }`}>
// //                     <Stethoscope className={`w-5 h-5 ${doctorId === doc.id ? 'text-white' : 'text-slate-500'}`} />
// //                   </div>
// //                   <div>
// //                     <p className="font-semibold text-slate-900 text-sm">{doc.name}</p>
// //                     <p className="text-slate-500 text-xs mt-0.5">{doc.specialization}</p>
// //                   </div>
// //                   {doctorId === doc.id && (
// //                     <div className="ml-auto w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center">
// //                       <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
// //                         <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
// //                       </svg>
// //                     </div>
// //                   )}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>

// //           {/* Date */}
// //           <div>
// //             <label className="block text-sm font-semibold text-slate-700 mb-2">Date</label>
// //             <input
// //               type="date"
// //               value={date}
// //               min={today}
// //               onChange={e => setDate(e.target.value)}
// //               required
// //               className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 text-sm"
// //             />
// //           </div>

// //           {/* Time */}
// //           <div>
// //             <label className="block text-sm font-semibold text-slate-700 mb-2">Time Slot</label>
// //             <div className="grid grid-cols-4 gap-2">
// //               {TIME_SLOTS.map(slot => (
// //                 <button
// //                   key={slot}
// //                   type="button"
// //                   onClick={() => setTime(slot)}
// //                   className={`py-2.5 rounded-xl border text-xs font-medium transition-all ${
// //                     time === slot
// //                       ? 'bg-blue-600 text-white border-blue-600'
// //                       : 'border-slate-200 bg-white text-slate-600 hover:border-blue-300'
// //                   }`}
// //                 >
// //                   {slot}
// //                 </button>
// //               ))}
// //             </div>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={submitting || !doctorId || !date || !time}
// //             className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:text-slate-400 text-white font-semibold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2"
// //           >
// //             {submitting && <Loader2 className="w-5 h-5 animate-spin" />}
// //             {submitting ? 'Booking...' : 'Confirm Appointment'}
// //           </button>
// //         </form>
// //       </div>
// //       <BottomNav />
// //     </div>
// //   )
// // }


// 'use client'

// import { useEffect, useState } from 'react'
// import { useRouter } from 'next/navigation'
// import { useAuth } from '@/components/AuthProvider'
// import { BottomNav } from '@/components/BottomNav'
// import { getSupabaseBrowserClient } from '@/lib/supabase/client'
// import type { Doctor } from '@/lib/types'
// import { TIME_SLOTS } from '@/lib/utils'
// import { ChevronLeft, Loader2, Stethoscope } from 'lucide-react'
// import Link from 'next/link'

// export default function BookPage() {
//   const { user, loading } = useAuth()
//   const [doctors, setDoctors] = useState<Doctor[]>([])
//   const [doctorId, setDoctorId] = useState('')
//   const [date, setDate] = useState('')
//   const [time, setTime] = useState('')
//   const router = useRouter()
//   const supabase = getSupabaseBrowserClient()

//   useEffect(() => {
//     if (!loading && !user) router.push('/login')
//   }, [loading, user, router])

//   useEffect(() => {
//     supabase
//       .from('doctors')
//       .select('*')
//       .order('name')
//       .then(({ data }) => setDoctors(data ?? []))
//   }, [])

//   const today = new Date().toISOString().split('T')[0]

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault()

//     // ✅ FIX: go to payment page with params
//     router.push(
//       `/payment?doctor=${doctorId}&date=${date}&time=${time}`
//     )
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 pb-24">
//       <div className="bg-white border-b px-5 pt-12 pb-4 flex items-center gap-3">
//         <Link href="/dashboard" className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center">
//           <ChevronLeft className="w-5 h-5" />
//         </Link>
//         <h1 className="font-bold">Book Appointment</h1>
//       </div>

//       <form onSubmit={handleSubmit} className="px-5 pt-6 space-y-5">

//         {/* DOCTORS */}
//         {doctors.map(doc => (
//           <button
//             key={doc.id}
//             type="button"
//             onClick={() => setDoctorId(doc.id)}
//             className={`w-full flex items-center gap-3 p-4 rounded-2xl border ${
//               doctorId === doc.id ? 'border-blue-500 bg-blue-50' : 'border-slate-200'
//             }`}
//           >
//             <Stethoscope />
//             <div>
//               <p className="font-semibold">{doc.name}</p>
//               <p className="text-xs text-slate-500">{doc.specialization}</p>
//             </div>
//           </button>
//         ))}

//         {/* DATE */}
//         <input
//           type="date"
//           value={date}
//           min={today}
//           onChange={e => setDate(e.target.value)}
//           className="w-full border p-3 rounded-xl"
//         />

//         {/* TIME */}
//         <div className="grid grid-cols-3 gap-2">
//           {TIME_SLOTS.map(t => (
//             <button
//               key={t}
//               type="button"
//               onClick={() => setTime(t)}
//               className={`p-2 rounded-xl border ${
//                 time === t ? 'bg-blue-600 text-white' : ''
//               }`}
//             >
//               {t}
//             </button>
//           ))}
//         </div>

//         <button
//           type="submit"
//           disabled={!doctorId || !date || !time}
//           className="w-full bg-blue-600 text-white py-4 rounded-2xl"
//         >
//           Continue to Payment
//         </button>
//       </form>

//       <BottomNav />
//     </div>
//   )
// }



'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import type { Doctor } from '@/lib/types'
import { TIME_SLOTS } from '@/lib/utils'
import { ChevronLeft, Loader2, Stethoscope } from 'lucide-react'
import Link from 'next/link'

export default function BookPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [doctorId, setDoctorId] = useState('')
  const [date, setDate] = useState('')
  const [time, setTime] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  useEffect(() => {
    const fetchDoctors = async () => {
      const { data, error } = await supabase
        .from('doctors')
        .select('*')
        .order('name')

      if (error) {
        console.error(error.message)
        return
      }

      setDoctors((data as Doctor[]) ?? [])
    }

    fetchDoctors()
  }, [])

  const today = new Date().toISOString().split('T')[0]

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    const res = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ doctor_id: doctorId, date, time }),
    })

    const data = await res.json()

    if (!res.ok) {
      setError(data.error || 'Failed to book appointment')
      setSubmitting(false)
      return
    }

    router.push(`/payment?appointment_id=${data.id}&doctor_id=${doctorId}`)
  }

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">

      <div className="bg-white px-5 pt-12 pb-4 flex items-center gap-3 border-b">
        <Link href="/dashboard" className="w-9 h-9 bg-slate-100 rounded-xl flex items-center justify-center">
          <ChevronLeft className="w-5 h-5" />
        </Link>
        <h1 className="font-bold">Book Appointment</h1>
      </div>

      <div className="px-5 pt-6 space-y-5">

        {error && <p className="text-red-500 text-sm">{error}</p>}

        {/* Doctors */}
        <div className="space-y-2">
          {doctors.map(doc => (
            <button
              key={doc.id}
              type="button"
              onClick={() => setDoctorId(doc.id)}
              className={`w-full flex items-center gap-3 p-4 rounded-2xl border ${
                doctorId === doc.id ? 'border-blue-500 bg-blue-50' : 'bg-white'
              }`}
            >
              <Stethoscope />
              <div className="text-left">
                <p className="font-semibold">{doc.name}</p>
                <p className="text-xs text-slate-500">
                  {doc.specialization} • ₦{doc.consultation_fee ?? 0}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Date */}
        <input
          type="date"
          value={date}
          min={today}
          onChange={e => setDate(e.target.value)}
          className="w-full p-3 border rounded-xl"
        />

        {/* Time */}
        <div className="grid grid-cols-4 gap-2">
          {TIME_SLOTS.map(slot => (
            <button
              key={slot}
              type="button"
              onClick={() => setTime(slot)}
              className={`p-2 rounded-xl border ${
                time === slot ? 'bg-blue-600 text-white' : ''
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        <button
          onClick={handleSubmit}
          disabled={!doctorId || !date || !time || submitting}
          className="w-full bg-blue-600 text-white p-4 rounded-2xl"
        >
          {submitting ? 'Booking...' : 'Continue to Payment'}
        </button>
      </div>

      <BottomNav />
    </div>
  )
}