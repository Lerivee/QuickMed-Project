// // 'use client'

// // import { useState } from 'react'
// // import { useRouter } from 'next/navigation'
// // import Link from 'next/link'
// // import { ChevronLeft, Loader2, Shield, Zap, Lock, CheckCircle2 } from 'lucide-react'

// // export default function PaymentPage() {
// //   const [cardNumber, setCardNumber] = useState('')
// //   const [expiry, setExpiry] = useState('')
// //   const [cvv, setCvv] = useState('')
// //   const [processing, setProcessing] = useState(false)
// //   const [success, setSuccess] = useState(false)
// //   const [txHash, setTxHash] = useState('')
// //   const router = useRouter()

// //   const generateBlockchainHash = () => {
// //     const chars = '0123456789ABCDEF'
// //     let hash = '0x'
// //     for (let i = 0; i < 40; i++) {
// //       hash += chars[Math.floor(Math.random() * chars.length)]
// //     }
// //     return hash
// //   }

// //   const handlePayment = async (e: React.FormEvent) => {
// //     e.preventDefault()
// //     setProcessing(true)

// //     // Simulate blockchain transaction
// //     await new Promise(r => setTimeout(r, 2000))

// //     const hash = generateBlockchainHash()
// //     setTxHash(hash)
// //     setSuccess(true)
// //     setProcessing(false)

// //     // Redirect after 3 seconds
// //     setTimeout(() => {
// //       router.push('/dashboard')
// //     }, 3000)
// //   }

// //   if (success) {
// //     return (
// //       <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex flex-col items-center justify-center px-4">
// //         <div className="text-center">
// //           <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
// //             <CheckCircle2 className="w-12 h-12 text-white" />
// //           </div>
// //           <h1 className="text-3xl font-bold text-green-900 mb-2">Payment Successful</h1>
// //           <p className="text-green-700 mb-6">Your appointment has been confirmed</p>
// //           <div className="bg-white rounded-2xl p-6 max-w-sm mx-auto border border-green-200 mb-6">
// //             <p className="text-xs text-slate-500 mb-2">Transaction Hash</p>
// //             <p className="text-sm font-mono text-green-600 break-all">{txHash}</p>
// //           </div>
// //           <p className="text-sm text-green-600">Redirecting to dashboard...</p>
// //         </div>
// //       </div>
// //     )
// //   }

// //   return (
// //     <div className="min-h-screen bg-slate-50 pb-24">
// //       <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
// //         <Link href="/book" className="w-9 h-9 flex items-center justify-center rounded-xl bg-slate-100">
// //           <ChevronLeft className="w-5 h-5 text-slate-600" />
// //         </Link>
// //         <h1 className="font-bold text-slate-900 text-lg">Secure Payment</h1>
// //       </div>

// //       <div className="px-5 pt-6 max-w-sm mx-auto space-y-5">
// //         {/* Info */}
// //         <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
// //           <Shield className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
// //           <div>
// //             <p className="font-semibold text-blue-900 text-sm">Blockchain Verified</p>
// //             <p className="text-blue-700 text-xs mt-1">Your payment is secured by blockchain technology</p>
// //           </div>
// //         </div>

// //         {/* Price breakdown */}
// //         <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
// //           <div className="flex justify-between items-center text-sm">
// //             <span className="text-slate-600">Consultation Fee</span>
// //             <span className="font-semibold text-slate-900">$50.00</span>
// //           </div>
// //           <div className="flex justify-between items-center text-sm">
// //             <span className="text-slate-600">Processing Fee</span>
// //             <span className="font-semibold text-slate-900">$2.50</span>
// //           </div>
// //           <div className="border-t border-slate-200 pt-3 flex justify-between items-center">
// //             <span className="text-sm font-semibold text-slate-900">Total</span>
// //             <span className="text-xl font-bold text-blue-600">$52.50</span>
// //           </div>
// //         </div>

// //         {/* Payment form */}
// //         <form onSubmit={handlePayment} className="bg-white rounded-2xl border border-slate-200 p-5 space-y-4">
// //           <div>
// //             <label className="block text-sm font-medium text-slate-700 mb-1.5">Card Number</label>
// //             <input
// //               type="text"
// //               value={cardNumber}
// //               onChange={e => setCardNumber(e.target.value.replace(/\D/g, '').slice(0, 16))}
// //               placeholder="4532 1234 5678 9010"
// //               required
// //               className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 text-sm"
// //             />
// //             <p className="text-xs text-slate-400 mt-1">Test: 4532123456789010</p>
// //           </div>

// //           <div className="grid grid-cols-2 gap-3">
// //             <div>
// //               <label className="block text-sm font-medium text-slate-700 mb-1.5">Expiry</label>
// //               <input
// //                 type="text"
// //                 value={expiry}
// //                 onChange={e => {
// //                   let val = e.target.value.replace(/\D/g, '')
// //                   if (val.length >= 2) val = val.slice(0, 2) + '/' + val.slice(2, 4)
// //                   setExpiry(val)
// //                 }}
// //                 placeholder="MM/YY"
// //                 required
// //                 className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 text-sm"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-sm font-medium text-slate-700 mb-1.5">CVV</label>
// //               <input
// //                 type="text"
// //                 value={cvv}
// //                 onChange={e => setCvv(e.target.value.replace(/\D/g, '').slice(0, 3))}
// //                 placeholder="123"
// //                 required
// //                 className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 text-slate-900 text-sm"
// //               />
// //             </div>
// //           </div>

// //           <button
// //             type="submit"
// //             disabled={processing || !cardNumber || !expiry || !cvv}
// //             className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-2xl transition-colors flex items-center justify-center gap-2 mt-6"
// //           >
// //             {processing ? (
// //               <>
// //                 <Loader2 className="w-5 h-5 animate-spin" />
// //                 Processing Payment...
// //               </>
// //             ) : (
// //               <>
// //                 <Zap className="w-5 h-5" />
// //                 Pay $52.50
// //               </>
// //             )}
// //           </button>

// //           <div className="flex items-center gap-2 text-xs text-slate-500 mt-3">
// //             <Lock className="w-4 h-4" />
// //             256-bit SSL encryption • PCI DSS compliant
// //           </div>
// //         </form>

// //         <p className="text-center text-xs text-slate-500">
// //           By proceeding, you agree to our Terms of Service and Privacy Policy
// //         </p>
// //       </div>
// //     </div>
// //   )
// // }



// 'use client'

// import { useEffect, useState } from 'react'
// import { useRouter, useSearchParams } from 'next/navigation'
// import { getSupabaseBrowserClient } from '@/lib/supabase/client'
// import { useAuth } from '@/components/AuthProvider'
// import { Loader2, Zap } from 'lucide-react'

// export default function PaymentPage() {
//   const router = useRouter()
//   const search = useSearchParams()
//   const supabase = getSupabaseBrowserClient()
//   const { user } = useAuth()

//   const doctorId = search.get('doctor')
//   const date = search.get('date')
//   const time = search.get('time')

//   const [fee, setFee] = useState(0)
//   const [processing, setProcessing] = useState(false)

//   useEffect(() => {
//     if (!doctorId) return

//     supabase
//       .from('doctors')
//       .select('consultation_fee')
//       .eq('id', doctorId)
//       .single()
//       .then(({ data }) => {
//         setFee(data?.consultation_fee ?? 50)
//       })
//   }, [doctorId])

//   const generateHash = () => {
//     return (
//       '0x' +
//       Array.from({ length: 40 })
//         .map(() => Math.floor(Math.random() * 16).toString(16))
//         .join('')
//     )
//   }

//   const handlePayment = async (e: React.FormEvent) => {
//     e.preventDefault()
//     setProcessing(true)

//     await new Promise(r => setTimeout(r, 1500))

//     const hash = generateHash()

//     const { data, error } = await supabase
//       .from('appointments')
//       .insert({
//         user_id: user?.id,
//         doctor_id: doctorId,
//         date,
//         time,
//         queue_number: Math.floor(Math.random() * 1000),
//         blockchain_tx_hash: hash,
//         status: 'pending',
//         payment_status: 'paid'
//       })
//       .select()
//       .single()

//     setProcessing(false)

//     if (error) {
//       alert(error.message)
//       return
//     }

//     router.push(`/appointment/${data.id}`)
//   }

//   return (
//     <div className="min-h-screen bg-slate-50 px-5 pt-20">
//       <div className="bg-white p-5 rounded-2xl border mb-5">
//         <p className="text-sm text-slate-500">Consultation Fee</p>
//         <h1 className="text-2xl font-bold text-blue-600">₦{fee}</h1>
//       </div>

//       <form onSubmit={handlePayment} className="space-y-4 bg-white p-5 rounded-2xl border">
//         <input placeholder="Card number" className="w-full border p-3 rounded-xl" />
//         <input placeholder="Expiry" className="w-full border p-3 rounded-xl" />
//         <input placeholder="CVV" className="w-full border p-3 rounded-xl" />

//         <button
//           disabled={processing}
//           className="w-full bg-blue-600 text-white py-4 rounded-2xl flex items-center justify-center gap-2"
//         >
//           {processing ? <Loader2 className="animate-spin" /> : <Zap />}
//           Pay ₦{fee}
//         </button>
//       </form>
//     </div>
//   )
// }


'use client'

import { useEffect, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'
import { Loader2, Zap, Shield, Lock, CheckCircle2 } from 'lucide-react'

export default function PaymentPage() {
  const supabase = getSupabaseBrowserClient()
  const router = useRouter()
  const params = useSearchParams()

  const appointmentId = params.get('appointment_id')
  const doctorId = params.get('doctor_id')

  const [fee, setFee] = useState(0)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [success, setSuccess] = useState(false)
  const [txHash, setTxHash] = useState('')

  useEffect(() => {
    const fetchFee = async () => {
      if (!doctorId) {
        setLoading(false)
        return
      }

      const { data, error } = await supabase
        .from('doctors')
        .select('consultation_fee')
        .eq('id', doctorId)
        .single()

      if (!error && data) {
        setFee(data.consultation_fee ?? 50)
      }

      setLoading(false)
    }

    fetchFee()
  }, [doctorId])

  const generateHash = () => {
    return (
      '0x' +
      Array.from({ length: 40 })
        .map(() => Math.floor(Math.random() * 16).toString(16))
        .join('')
    )
  }

  const handlePay = async () => {
    if (!appointmentId) return

    setProcessing(true)

    await new Promise(r => setTimeout(r, 1500))

    const hash = generateHash()
    setTxHash(hash)

    const { error } = await supabase
      .from('appointments')
      .update({
        blockchain_tx_hash: hash,
        status: 'confirmed',
      })
      .eq('id', appointmentId)

    setProcessing(false)

    if (error) {
      alert(error.message)
      return
    }

    setSuccess(true)

    setTimeout(() => {
      router.push(`/appointment/${appointmentId}`)
    }, 2000)
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-green-100 flex flex-col items-center justify-center px-4">
        <div className="text-center">
          <div className="w-20 h-20 bg-green-600 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
            <CheckCircle2 className="w-12 h-12 text-white" />
          </div>

          <h1 className="text-3xl font-bold text-green-900 mb-2">
            Payment Successful
          </h1>

          <p className="text-green-700 mb-6">
            Your appointment has been confirmed
          </p>

          <div className="bg-white rounded-2xl p-6 max-w-sm mx-auto border border-green-200 mb-6">
            <p className="text-xs text-slate-500 mb-2">
              Transaction Hash
            </p>
            <p className="text-sm font-mono text-green-600 break-all">
              {txHash}
            </p>
          </div>

          <p className="text-sm text-green-600">
            Redirecting...
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">

      {/* HEADER */}
      <div className="bg-white border-b border-slate-100 px-5 pt-12 pb-4">
        <h1 className="font-bold text-slate-900 text-lg">
          Secure Payment
        </h1>
      </div>

      <div className="px-5 pt-6 max-w-sm mx-auto space-y-5">

        {/* SECURITY BANNER */}
        <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 flex items-start gap-3">
          <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
          <div>
            <p className="font-semibold text-blue-900 text-sm">
              Blockchain Verified
            </p>
            <p className="text-blue-700 text-xs mt-1">
              Your payment is secured and encrypted
            </p>
          </div>
        </div>

        {/* PRICE CARD */}
        <div className="bg-white rounded-2xl border border-slate-200 p-4 space-y-3">
          <div className="flex justify-between text-sm">
            <span className="text-slate-600">
              Consultation Fee
            </span>
            <span className="font-semibold text-slate-900">
              ₦{fee}
            </span>
          </div>

          <div className="flex justify-between text-sm">
            <span className="text-slate-600">
              Processing Fee
            </span>
            <span className="font-semibold text-slate-900">
              ₦200
            </span>
          </div>

          <div className="border-t pt-3 flex justify-between">
            <span className="font-semibold">
              Total
            </span>
            <span className="text-blue-600 font-bold">
              ₦{fee + 200}
            </span>
          </div>
        </div>

        {/* PAY BUTTON */}
        <button
          onClick={handlePay}
          disabled={processing || !appointmentId}
          className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-semibold py-4 rounded-2xl flex items-center justify-center gap-2"
        >
          {processing ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Processing...
            </>
          ) : (
            <>
              <Zap className="w-5 h-5" />
              Pay ₦{fee + 200}
            </>
          )}
        </button>

        {/* SECURITY FOOTER */}
        <div className="flex items-center gap-2 text-xs text-slate-500 justify-center">
          <Lock className="w-4 h-4" />
          Secure encrypted payment
        </div>

      </div>
    </div>
  )
}