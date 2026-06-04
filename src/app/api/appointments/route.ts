import { NextResponse } from 'next/server'
import { getSupabaseServerClient } from '@/lib/supabase/server'
import { generateBlockchainHash } from '@/lib/utils'
import QRCode from 'qrcode'

export async function POST(request: Request) {
  const supabase = await getSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body = await request.json()
  const { doctor_id, date, time } = body

  if (!doctor_id || !date || !time) {
    return NextResponse.json({ error: 'doctor_id, date, and time are required' }, { status: 400 })
  }

  // Calculate queue number
  const { count } = await supabase
    .from('appointments')
    .select('*', { count: 'exact', head: true })
    .eq('doctor_id', doctor_id)
    .eq('date', date)
    .neq('status', 'cancelled')

  const queueNumber = (count ?? 0) + 1
  const blockchainTxHash = generateBlockchainHash()

  const qrPayload = JSON.stringify({
    doctor_id,
    date,
    time,
    queue: queueNumber,
    tx: blockchainTxHash,
  })

  const qrCodeData = await QRCode.toDataURL(qrPayload)

  const { data, error } = await supabase
    .from('appointments')
    .insert({
      user_id: user.id,
      doctor_id,
      date,
      time,
      queue_number: queueNumber,
      qr_code_data: qrCodeData,
      blockchain_tx_hash: blockchainTxHash,
      status: 'pending',
    })
    .select('*, doctors(*)')
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data, { status: 201 })
}

export async function GET(request: Request) {
  const supabase = await getSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { searchParams } = new URL(request.url)
  const all = searchParams.get('all')

  const { data: profile } = await supabase.from('profiles').select('role').eq('id', user.id).maybeSingle()

  let query = supabase
    .from('appointments')
    .select('*, doctors(*), profiles(name)')
    .order('created_at', { ascending: false })

  if (all === 'true' && profile?.role === 'admin') {
    // Return all appointments for admin
  } else {
    query = query.eq('user_id', user.id)
  }

  const { data, error } = await query
  if (error) return NextResponse.json({ error: error.message }, { status: 500 })
  return NextResponse.json(data)
}
