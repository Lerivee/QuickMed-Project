'use client'

import { useEffect, useState } from 'react'
import { Bell, X } from 'lucide-react'
import { getSupabaseBrowserClient } from '@/lib/supabase/client'

export interface Notification {
  id: string
  type: 'appointment_update' | 'payment_received' | 'appointment_booked'
  title: string
  message: string
  timestamp: number
  read: boolean
}

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>([])
  const [open, setOpen] = useState(false)
  const supabase = getSupabaseBrowserClient()

  useEffect(() => {
    const channel = supabase
      .channel('notifications')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'appointments' },
        (payload: any) => {
          const appt = payload.new
          addNotification({
            type: 'appointment_update',
            title: 'Appointment Updated',
            message: `Your appointment status is now ${appt.status}`,
          })
        }
      )
      .subscribe()

    return () => {
      channel.unsubscribe()
    }
  }, [supabase])

  const addNotification = (notif: Omit<Notification, 'id' | 'timestamp' | 'read'>) => {
    const id = Math.random().toString(36).slice(2)
    const newNotif: Notification = {
      ...notif,
      id,
      timestamp: Date.now(),
      read: false,
    }
    setNotifications(prev => [newNotif, ...prev])

    // Auto-dismiss after 5 seconds
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id))
    }, 5000)
  }

  const unreadCount = notifications.filter(n => !n.read).length

  return (
    <div className="fixed top-4 right-4 z-50">
      {/* Toast notifications */}
      <div className="space-y-2">
        {notifications.slice(0, 3).map(notif => (
          <div
            key={notif.id}
            className="bg-white border border-slate-200 rounded-xl shadow-lg p-4 max-w-sm animate-in slide-in-from-top-4 duration-300"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex-1">
                <p className="font-semibold text-slate-900 text-sm">{notif.title}</p>
                <p className="text-slate-500 text-xs mt-1">{notif.message}</p>
              </div>
              <button
                onClick={() => setNotifications(prev => prev.filter(n => n.id !== notif.id))}
                className="text-slate-300 hover:text-slate-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Notification bell */}
      <button
        onClick={() => setOpen(!open)}
        className="fixed bottom-24 right-4 w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-all"
      >
        <div className="relative">
          <Bell className="w-6 h-6" />
          {unreadCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
              {Math.min(unreadCount, 9)}
            </span>
          )}
        </div>
      </button>

      {/* Notification panel */}
      {open && (
        <div className="fixed bottom-32 right-4 w-80 bg-white rounded-2xl shadow-xl border border-slate-200 p-0 max-h-96 overflow-y-auto">
          <div className="sticky top-0 bg-white border-b border-slate-100 px-4 py-3 flex items-center justify-between">
            <h3 className="font-semibold text-slate-900">Notifications</h3>
            <button onClick={() => setOpen(false)} className="text-slate-300 hover:text-slate-600">
              <X className="w-4 h-4" />
            </button>
          </div>
          {notifications.length === 0 ? (
            <div className="p-8 text-center">
              <Bell className="w-10 h-10 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">No notifications yet</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-100">
              {notifications.map(notif => (
                <div key={notif.id} className="px-4 py-3 hover:bg-slate-50 cursor-pointer">
                  <p className="font-medium text-slate-900 text-sm">{notif.title}</p>
                  <p className="text-slate-500 text-xs mt-1">{notif.message}</p>
                  <p className="text-slate-400 text-[10px] mt-2">
                    {new Date(notif.timestamp).toLocaleTimeString()}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}
