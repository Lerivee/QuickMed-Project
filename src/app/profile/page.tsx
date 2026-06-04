// 'use client'

// import { useAuth } from '@/components/AuthProvider'
// import { BottomNav } from '@/components/BottomNav'
// import { useRouter } from 'next/navigation'
// import { useEffect } from 'react'
// import { LogOut, User as User2, Shield, CalendarCheck } from 'lucide-react'

// export default function ProfilePage() {
//   const { user, profile, loading, signOut } = useAuth()
//   const router = useRouter()

//   useEffect(() => {
//     if (!loading && !user) router.push('/login')
//   }, [loading, user, router])

//   const handleSignOut = async () => {
//     await signOut()
//     router.push('/login')
//   }

//   if (loading) return (
//     <div className="min-h-screen flex items-center justify-center">
//       <div className="w-8 h-8 border-4 border-blue-600 border-t-transparent rounded-full animate-spin" />
//     </div>
//   )

//   return (
//     <div className="min-h-screen bg-slate-50 pb-24">
//       <div className="bg-blue-600 px-5 pt-12 pb-20">
//         <h1 className="text-white text-xl font-bold">Profile</h1>
//       </div>

//       <div className="px-5 -mt-10 space-y-4">
//         {/* Avatar Card */}
//         <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">
//           <div className="w-20 h-20 bg-blue-100 rounded-full flex items-center justify-center mb-4">
//             <User2 className="w-10 h-10 text-blue-600" />
//           </div>
//           <h2 className="text-xl font-bold text-slate-900">{profile?.name}</h2>
//           <p className="text-slate-500 text-sm mt-1">{user?.email}</p>
//           <span className={`mt-3 text-xs font-semibold px-3 py-1 rounded-full capitalize ${
//             profile?.role === 'admin' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
//           }`}>
//             {profile?.role}
//           </span>
//         </div>

//         {/* Info */}
//         <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">
//           <MenuItem icon={<User2 className="w-5 h-5 text-blue-600" />} label="Full Name" value={profile?.name ?? '—'} />
//           <MenuItem icon={<Shield className="w-5 h-5 text-blue-600" />} label="Account Type" value={profile?.role ?? '—'} capitalize />
//           <MenuItem icon={<CalendarCheck className="w-5 h-5 text-blue-600" />} label="Member Since"
//             value={profile?.created_at ? new Date(profile.created_at).toLocaleDateString() : '—'} />
//         </div>

//         {/* Sign out */}
//         <button
//           onClick={handleSignOut}
//           className="w-full flex items-center justify-center gap-2 bg-red-50 text-red-600 font-semibold py-4 rounded-2xl border border-red-100 active:scale-[0.98] transition-all"
//         >
//           <LogOut className="w-5 h-5" />
//           Sign Out
//         </button>
//       </div>
//       <BottomNav />
//     </div>
//   )
// }

// function MenuItem({ icon, label, value, capitalize }: {
//   icon: React.ReactNode; label: string; value: string; capitalize?: boolean
// }) {
//   return (
//     <div className="flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0">
//       <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
//         {icon}
//       </div>
//       <div className="flex-1 min-w-0">
//         <p className="text-xs text-slate-400">{label}</p>
//         <p className={`text-sm font-medium text-slate-900 mt-0.5 ${capitalize ? 'capitalize' : ''}`}>{value}</p>
//       </div>
//     </div>
//   )
// }
'use client'

import { useEffect, useState } from 'react'
import { useAuth } from '@/components/AuthProvider'
import { BottomNav } from '@/components/BottomNav'
import { useRouter } from 'next/navigation'
import { LogOut, User as User2, Shield, CalendarCheck, Pencil } from 'lucide-react'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export default function ProfilePage() {
  const { user, profile, loading, signOut } = useAuth()
  const router = useRouter()
  const supabase = getSupabaseBrowserClient()

  const [editing, setEditing] = useState(false)
  const [name, setName] = useState('')
  const [avatar, setAvatar] = useState<string | null>(null)
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    if (!loading && !user) router.push('/login')
  }, [loading, user, router])

  useEffect(() => {
    if (profile) {
      setName(profile.name || '')
      setAvatar(profile.avatar_url || null)
    }
  }, [profile])

  // =========================
  // UPLOAD AVATAR
  // =========================
  const uploadAvatar = async (file: File) => {
    if (!user) return

    setUploading(true)

    const filePath = `${user.id}/${Date.now()}-${file.name}`

    const { error } = await supabase.storage
      .from('avatars')
      .upload(filePath, file)

    if (error) {
      alert(error.message)
      setUploading(false)
      return
    }

    const { data } = supabase.storage
      .from('avatars')
      .getPublicUrl(filePath)

    setAvatar(data.publicUrl)

    await supabase
      .from('profiles')
      .update({ avatar_url: data.publicUrl })
      .eq('id', user.id)

    setUploading(false)
  }

  // =========================
  // SAVE PROFILE NAME
  // =========================
  const saveProfile = async () => {
    if (!user) return

    await supabase
      .from('profiles')
      .update({ name })
      .eq('id', user.id)

    setEditing(false)
  }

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

      {/* HEADER */}
      <div className="bg-blue-600 px-5 pt-12 pb-20">
        <h1 className="text-white text-xl font-bold">Profile</h1>
      </div>

      <div className="px-5 -mt-10 space-y-4">

        {/* ===================== AVATAR CARD ===================== */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex flex-col items-center text-center">

          {/* AVATAR + EDIT ICON */}
          <div className="relative w-20 h-20 mb-4">
            <div className="w-20 h-20 bg-blue-100 rounded-full overflow-hidden flex items-center justify-center">
              {avatar ? (
                <img src={avatar} className="w-full h-full object-cover" />
              ) : (
                <User2 className="w-10 h-10 text-blue-600" />
              )}
            </div>

            {/* edit icon */}
            <label className="absolute bottom-0 right-0 bg-blue-600 p-1.5 rounded-full cursor-pointer">
              <Pencil className="w-3 h-3 text-white" />
              <input
                type="file"
                accept="image/*"
                hidden
                onChange={(e) => {
                  const file = e.target.files?.[0]
                  if (file) uploadAvatar(file)
                }}
              />
            </label>
          </div>

          {/* NAME */}
          {editing ? (
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="text-xl font-bold text-center border-b border-blue-500 outline-none"
            />
          ) : (
            <h2 className="text-xl font-bold text-slate-900">{name}</h2>
          )}

          <p className="text-slate-500 text-sm mt-1">{user?.email}</p>

          <span className={`mt-3 text-xs font-semibold px-3 py-1 rounded-full capitalize ${
            profile?.role === 'admin'
              ? 'bg-blue-100 text-blue-700'
              : 'bg-green-100 text-green-700'
          }`}>
            {profile?.role}
          </span>

          {/* EDIT / SAVE BUTTON */}
          <div className="flex gap-2 mt-4">
            {!editing ? (
              <button
                onClick={() => setEditing(true)}
                className="bg-blue-600 text-white px-4 py-2 rounded-xl text-sm"
              >
                Edit Profile
              </button>
            ) : (
              <button
                onClick={saveProfile}
                className="bg-green-600 text-white px-4 py-2 rounded-xl text-sm"
              >
                Save
              </button>
            )}
          </div>

          {uploading && (
            <p className="text-xs text-blue-500 mt-2">Uploading image...</p>
          )}
        </div>

        {/* ===================== INFO ===================== */}
        <div className="bg-white rounded-2xl border border-slate-100 shadow-sm overflow-hidden">

          <MenuItem
            icon={<User2 className="w-5 h-5 text-blue-600" />}
            label="Full Name"
            value={name}
          />

          <MenuItem
            icon={<Shield className="w-5 h-5 text-blue-600" />}
            label="Account Type"
            value={profile?.role ?? '—'}
            capitalize
          />

          <MenuItem
            icon={<CalendarCheck className="w-5 h-5 text-blue-600" />}
            label="Member Since"
            value={profile?.created_at
              ? new Date(profile.created_at).toLocaleDateString()
              : '—'
            }
          />
        </div>

        {/* SIGN OUT */}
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

// =========================
// MENU ITEM COMPONENT
// =========================
function MenuItem({
  icon,
  label,
  value,
  capitalize
}: {
  icon: React.ReactNode
  label: string
  value: string
  capitalize?: boolean
}) {
  return (
    <div className="flex items-center gap-4 px-5 py-4 border-b border-slate-50 last:border-0">
      <div className="w-9 h-9 bg-blue-50 rounded-xl flex items-center justify-center flex-shrink-0">
        {icon}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-xs text-slate-400">{label}</p>
        <p className={`text-sm font-medium text-slate-900 mt-0.5 ${capitalize ? 'capitalize' : ''}`}>
          {value}
        </p>
      </div>
    </div>
  )
}