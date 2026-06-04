'use client'

import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { LogOut, User as User2, Shield, CalendarCheck } from 'lucide-react'

export default function ProfilePage() {
  const { user, profile, loading, signOut } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  const handleSignOut = async () => {
    await signOut()
    router.push('/login')
  }

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  )

  return (
    <div className="min-h-screen bg-slate-50 pb-24">
      <div className="bg-blue-600 px-5 pt-12 pb-20">
        <h1 className="text-white text-xl font-bold">Profile</h1>
      </div>

      <div className="px-5 -mt-10 space-y-4">
        {/* Avatar Card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
            <User2 className="w-10 h-10 text-blue-600" />
          </div>
          <h2 className="text-xl font-bold text-slate-900">{profile?.name}</h2>
          <p className="text-slate-500 text-sm mt-1">{user?.email}</p>
          <span className={`mt-3 text-xs font-semibold px-3 py-1 rounded-full capitalize ${
            profile?.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
          }`}>
            {profile?.role}
          </span>
        </div>

        {/* Info */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
          <MenuItem icon={<User2 className="w-5 h-5 text-blue-600" />} label="Full Name" value={profile?.name ?? '—'} />
          <MenuItem icon={<Shield className="w-5 h-5 text-blue-600" />} label="Account Type" value={profile?.role ?? '—'} capitalize />
          <MenuItem icon={<CalendarCheck className="w-5 h-5 text-blue-600" />} label="Member Since"
            value={profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'} />
        </div>

        {/* Sign out */}
        <button
          onClick={handleSignOut}
          className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-4 rounded-2xl border border-red-100 active:scale-[0.98] transition-all"
        >
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>
      </div>
      <BottomNav />
    </div>
  )
}

function MenuItem({ icon, label, value, capitalize }: {
  icon: React.ReactNode; label: string; value: string; capitalize?: boolean
}) {
  return (
    <div className="flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0">
      <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className={`text-sm font-medium text-slate-900 mt-0.5 ${capitalize ? 'capitalize' : ''}`}>{value}</p>
      </div>
    </div>
  )
}
