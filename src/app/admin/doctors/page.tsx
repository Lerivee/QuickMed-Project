'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'

import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

import {
  ChevronLeft,
  Plus,
  X,
  Stethoscope,
  Pencil,
  Trash2,
  Clock3,
  Building2,
  Phone,
  FileText,
  DollarSign,
} from 'lucide-react'

type Doctor = {
  id: string
  name: string
  specialization: string
  experience_years: number | null
  hospital: string | null
  phone: string | null
  bio: string | null
  consultation_fee: number | null
}

export default function AdminDoctorsPage() {
  const { user, profile, loading } = useAuth()
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const [doctors, setDoctors] = useState<Doctor[]>([])
  const [showForm, setShowForm] = useState(false)
  const [editingDoctor, setEditingDoctor] = useState<string | null>(null)

  const [name, setName] = useState('')
  const [specialization, setSpecialization] = useState('')
  const [experienceYears, setExperienceYears] = useState('')
  const [hospital, setHospital] = useState('')
  const [phone, setPhone] = useState('')
  const [bio, setBio] = useState('')
  const [consultationFee, setConsultationFee] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (!loading && (!user || profile?.role !== 'admin')) {
      router.push('/login')
    }
  }, [loading, user, profile, router])

  const fetchDoctors = async () => {
    const { data, error } = await supabase
      .from('doctors')
      .select('*')
      .order('name')

    if (!error) setDoctors(data ?? [])
  }

  useEffect(() => {
    if (profile?.role === 'admin') fetchDoctors()
  }, [profile])

  const resetForm = () => {
    setName('')
    setSpecialization('')
    setExperienceYears('')
    setHospital('')
    setPhone('')
    setBio('')
    setConsultationFee('')
    setEditingDoctor(null)
    setShowForm(false)
    setError('')
  }

  const handleAddOrUpdate = async (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      const payload = {
        name,
        specialization,
        experience_years: experienceYears ? Number(experienceYears) : null,
        hospital,
        phone,
        bio,
        consultation_fee: consultationFee ? Number(consultationFee) : null,
      }

      // ✅ FIX 1: insert MUST be array
      if (editingDoctor) {
        const { error } = await supabase
          .from('doctors')
          .update(payload)
          .eq('id', editingDoctor)

        if (error) throw error
      } else {
        const { error } = await supabase
          .from('doctors')
          .insert([payload])   // 👈 FIXED HERE

        if (error) throw error
      }

      resetForm()
      fetchDoctors()
    } catch (err: any) {
      setError(err.message ?? 'Something went wrong')
    } finally {
      setSubmitting(false)
    }
  }

  const handleDelete = async (id: string) => {
    const confirmed = confirm('Are you sure you want to delete this doctor?')
    if (!confirmed) return

    const { error } = await supabase
      .from('doctors')
      .delete()
      .eq('id', id)

    if (!error) fetchDoctors()
    else alert(error.message)
  }

  const handleEdit = (doctor: Doctor) => {
    setName(doctor.name ?? '')
    setSpecialization(doctor.specialization ?? '')
    setExperienceYears(doctor.experience_years?.toString() ?? '')
    setHospital(doctor.hospital ?? '')
    setPhone(doctor.phone ?? '')
    setBio(doctor.bio ?? '')
    setConsultationFee(doctor.consultation_fee?.toString() ?? '')
    setEditingDoctor(doctor.id)
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 pb-24">

      {/* HEADER (UNCHANGED DESIGN) */}
      <div className="sticky top-0 z-20 bg-white/90 backdrop-blur-xl border-b border-slate-100 px-5 pt-12 pb-4 flex items-center gap-3">
        <Link href="/admin" className="w-10 h-10 rounded-2xl bg-slate-100 flex items-center justify-center">
          <ChevronLeft className="w-5 h-5 text-slate-700" />
        </Link>

        <div className="flex-1">
          <h1 className="font-bold text-slate-900 text-lg">Manage Doctors</h1>
          <p className="text-xs text-slate-500 mt-1">Hospital doctor administration</p>
        </div>

        <button
          onClick={() => (showForm ? resetForm() : setShowForm(true))}
          className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center shadow-lg shadow-blue-200"
        >
          {showForm ? <X className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-white" />}
        </button>
      </div>

      <div className="px-5 pt-5 space-y-5">

        {/* FORM (UNCHANGED STRUCTURE + FIXED FIELD) */}
        {showForm && (
          <div className="bg-white rounded-3xl border border-blue-100 p-5 shadow-sm">

            <div className="flex items-center gap-3 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center">
                <Stethoscope className="w-7 h-7 text-blue-600" />
              </div>

              <div>
                <h2 className="font-bold text-slate-900 text-lg">
                  {editingDoctor ? 'Edit Doctor' : 'Add Doctor'}
                </h2>
                <p className="text-sm text-slate-500">Enter doctor information</p>
              </div>
            </div>

            <form onSubmit={handleAddOrUpdate} className="space-y-4">

              {error && (
                <div className="bg-red-50 border border-red-100 text-red-600 text-sm rounded-2xl px-4 py-3">
                  {error}
                </div>
              )}

              <input value={name} onChange={e => setName(e.target.value)} placeholder="Doctor Name"
                className="w-full px-4 py-3 rounded-2xl border" />

              <input value={specialization} onChange={e => setSpecialization(e.target.value)} placeholder="Specialization"
                className="w-full px-4 py-3 rounded-2xl border" />

              <input value={experienceYears} onChange={e => setExperienceYears(e.target.value)} placeholder="Experience Years"
                className="w-full px-4 py-3 rounded-2xl border" />

              <input value={hospital} onChange={e => setHospital(e.target.value)} placeholder="Hospital"
                className="w-full px-4 py-3 rounded-2xl border" />

              <input value={phone} onChange={e => setPhone(e.target.value)} placeholder="Phone"
                className="w-full px-4 py-3 rounded-2xl border" />

              <input value={consultationFee} onChange={e => setConsultationFee(e.target.value)} placeholder="Consultation Fee"
                className="w-full px-4 py-3 rounded-2xl border" />

              <textarea value={bio} onChange={e => setBio(e.target.value)} placeholder="Bio"
                className="w-full px-4 py-3 rounded-2xl border" />

              <button
                disabled={submitting}
                className="w-full bg-blue-600 text-white py-3 rounded-2xl"
              >
                {submitting ? 'Saving...' : editingDoctor ? 'Update Doctor' : 'Add Doctor'}
              </button>
            </form>
          </div>
        )}

        {/* LIST (UNCHANGED DESIGN) */}
        <div className="space-y-4">
          {doctors.map(doc => (
            <div key={doc.id} className="bg-white rounded-3xl border p-5 shadow-sm">

              <div className="flex justify-between">
                <div>
                  <h3 className="font-bold text-lg">{doc.name}</h3>
                  <p className="text-blue-600 text-sm">{doc.specialization}</p>

                  <p className="text-sm mt-2">
                    Fee: ₦{doc.consultation_fee ?? 0}
                  </p>
                </div>

                <div className="flex gap-2">
                  <button onClick={() => handleEdit(doc)}>
                    <Pencil />
                  </button>
                  <button onClick={() => handleDelete(doc.id)}>
                    <Trash2 />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      <BottomNav />
    </div>
  )
}