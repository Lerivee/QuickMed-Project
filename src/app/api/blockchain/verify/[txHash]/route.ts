import { NextResponse } from 'next/server'
import { getSupabaseServerClient } from '@/lib/supabase/server'

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ txHash: string }> }
) {
  const supabase = await getSupabaseServerClient()
  const { txHash } = await params

  const { data, error } = await supabase
    .from('appointments')
    .select('id, blockchain_tx_hash, status, date, time, doctors(name)')
    .eq('blockchain_tx_hash', txHash)
    .maybeSingle()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  if (!data) {
    return NextResponse.json({ verified: false, message: 'Transaction not found' }, { status: 404 })
  }

  return NextResponse.json({
    verified: true,
    txHash: data.blockchain_tx_hash,
    appointmentId: data.id,
    status: data.status,
    date: data.date,
    time: data.time,
    doctor: data.doctors,
  })
}
