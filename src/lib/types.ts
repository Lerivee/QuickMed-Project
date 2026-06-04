export type UserRole = 'patient' | 'admin'

export interface Profile {
  avatar_url: null
  id: string
  name: string
  role: UserRole
  created_at: string
}

export interface Doctor {
  consultation_fee: number
  id: string
  name: string
  specialization: string
  created_at: string
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled'

export interface Appointment {
  id: string
  user_id: string
  doctor_id: string
  date: string
  time: string
  queue_number: number
  qr_code_data: string
  blockchain_tx_hash: string
  status: AppointmentStatus
  created_at: string
  doctors?: Doctor
  profiles?: Profile
}
