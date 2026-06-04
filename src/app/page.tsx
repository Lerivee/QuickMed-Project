import Link from 'next/link'
import { redirect } from 'next/navigation'
import { getSupabaseServerClient } from '@/lib/supabase/server'
import {
  Calendar,
  ShieldCheck,
  QrCode,
  Bell,
  Smartphone,
  Activity,
  ArrowRight,
  Stethoscope,
} from 'lucide-react'

export default async function Home() {
  const supabase = await getSupabaseServerClient()

  const {
    data: { user },
  } = await supabase.auth.getUser()

  if (user) {
    const { data: profile } = await supabase
      .from('profiles')
      .select('role')
      .eq('id', user.id)
      .maybeSingle()

    if (profile?.role === 'admin') {
      redirect('/admin')
    }

    redirect('/dashboard')
  }

  return (
    <main className="min-h-screen bg-white overflow-hidden">
      {/* NAVBAR */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-blue-100 bg-white/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
          <div className="inline-flex items-center justify-center w-15 h-14 bg-blue-600 rounded-2xl mb-4 shadow-lg">
            <svg className="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5}
                d="M12 4v8m-4-4h8M6 20h12a2 2 0 002-2v-4a2 2 0 00-2-2H6a2 2 0 00-2 2v4a2 2 0 002 2z" />
            </svg>
          </div>

            <div>
              <h1 className="text-xl font-bold text-slate-900">
                QuickMed
              </h1>
              <p className="text-xs text-slate-500">
                Smart Healthcare Platform
              </p>
            </div>
          </div>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#features" className="hover:text-blue-600 transition">
              Features
            </a>

            <a href="#how" className="hover:text-blue-600 transition">
              How It Works
            </a>

            <a href="#security" className="hover:text-blue-600 transition">
              Security
            </a>

            <a href="#contact" className="hover:text-blue-600 transition">
              Contact
            </a>
          </nav>

          <Link
            href="/login"
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-xl text-sm font-semibold transition shadow-lg shadow-blue-200"
          >
            Login
          </Link>
        </div>
      </header>

      {/* HERO */}
      <section className="relative pt-36 pb-24 px-6">
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
          <div className="absolute w-[500px] h-[500px] bg-blue-100 rounded-full blur-3xl -top-32 -left-32 opacity-70" />
          <div className="absolute w-[400px] h-[400px] bg-cyan-100 rounded-full blur-3xl top-40 right-0 opacity-70" />
        </div>

        <div className="relative max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          {/* LEFT */}
          <div>
            <div className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 px-4 py-2 rounded-full text-sm text-blue-700 font-medium mb-8">
              <ShieldCheck className="w-4 h-4" />
              Blockchain Verified Appointment System
            </div>

            <h1 className="text-5xl lg:text-7xl font-black leading-tight text-slate-900">
              Smart Hospital
              <span className="block text-blue-600">
                Appointment &
              </span>
              Queue Management
            </h1>

            <p className="mt-8 text-lg text-slate-600 leading-relaxed max-w-xl">
              QuickMed transforms healthcare scheduling with
              online appointments, QR check-ins, blockchain
              verification, smart queues, and real-time patient
              notifications.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <Link
                href="/register"
                className="group inline-flex items-center justify-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-8 py-4 rounded-2xl font-semibold transition shadow-2xl shadow-blue-200"
              >
                Get Started
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition" />
              </Link>

              <Link
                href="/login"
                className="inline-flex items-center justify-center border border-slate-200 hover:border-blue-300 hover:bg-blue-50 px-8 py-4 rounded-2xl font-semibold text-slate-700 transition"
              >
                Login
              </Link>
            </div>

            <div className="mt-14 flex items-center gap-10">
              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  10K+
                </h3>
                <p className="text-slate-500 text-sm">
                  Appointments Managed
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  99.9%
                </h3>
                <p className="text-slate-500 text-sm">
                  Queue Accuracy
                </p>
              </div>

              <div>
                <h3 className="text-3xl font-black text-slate-900">
                  24/7
                </h3>
                <p className="text-slate-500 text-sm">
                  Digital Access
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="relative">
            <div className="bg-white border border-blue-100 rounded-[32px] shadow-2xl shadow-blue-100 p-6">
              <div className="bg-gradient-to-br from-blue-600 to-cyan-500 rounded-[28px] p-8 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-blue-100 text-sm">
                      Current Queue
                    </p>

                    <h2 className="text-6xl font-black mt-2">
                      A-24
                    </h2>
                  </div>

                  <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center backdrop-blur-xl">
                    <QrCode className="w-10 h-10" />
                  </div>
                </div>

                <div className="mt-10 bg-white/10 rounded-2xl p-5 backdrop-blur-xl">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-blue-100 text-sm">
                        Next Appointment
                      </p>

                      <h3 className="text-xl font-bold mt-1">
                        Dr. Sarah Johnson
                      </h3>
                    </div>

                    <Calendar className="w-8 h-8 text-blue-100" />
                  </div>

                  <div className="mt-4 flex items-center justify-between text-sm">
                    <span>10:30 AM</span>
                    <span>Cardiology Unit</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mt-6">
                <div className="bg-slate-50 rounded-2xl p-5">
                  <Bell className="text-blue-600 w-7 h-7 mb-3" />
                  <h3 className="font-bold text-slate-900">
                    Smart Alerts
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Appointment reminders & queue updates
                  </p>
                </div>

                <div className="bg-slate-50 rounded-2xl p-5">
                  <Smartphone className="text-blue-600 w-7 h-7 mb-3" />
                  <h3 className="font-bold text-slate-900">
                    Mobile Ready
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    Installable PWA for phones & tablets
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section
        id="features"
        className="py-24 px-6 bg-slate-50"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <p className="text-blue-600 font-semibold uppercase tracking-wider">
              Features
            </p>

            <h2 className="text-4xl font-black text-slate-900 mt-3">
              Everything Needed For Modern Healthcare
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: 'Appointment Scheduling',
                text: 'Book appointments online seamlessly.',
              },
              {
                icon: QrCode,
                title: 'QR Check-In',
                text: 'Fast hospital verification system.',
              },
              {
                icon: ShieldCheck,
                title: 'Blockchain Verification',
                text: 'Secure tamper-proof validation.',
              },
              {
                icon: Bell,
                title: 'Smart Notifications',
                text: 'Real-time reminders before appointments.',
              },
              {
                icon: Smartphone,
                title: 'Mobile PWA',
                text: 'Works beautifully on all devices.',
              },
              {
                icon: Stethoscope,
                title: 'Doctor Dashboard',
                text: 'Manage schedules and patient queues.',
              },
            ].map((feature, index) => (
              <div
                key={index}
                className="group bg-white rounded-3xl p-8 border border-slate-100 hover:border-blue-200 hover:shadow-2xl hover:shadow-blue-100 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-blue-50 flex items-center justify-center mb-6 group-hover:bg-blue-600 transition">
                  <feature.icon className="w-7 h-7 text-blue-600 group-hover:text-white transition" />
                </div>

                <h3 className="text-xl font-bold text-slate-900">
                  {feature.title}
                </h3>

                <p className="text-slate-500 mt-3 leading-relaxed">
                  {feature.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-gradient-to-r from-blue-600 to-cyan-500 rounded-[40px] p-14 text-center text-white shadow-2xl shadow-blue-200">
          <h2 className="text-5xl font-black">
            Ready To Transform Healthcare?
          </h2>

          <p className="mt-6 text-lg text-blue-100 max-w-2xl mx-auto">
            Join the future of hospital appointment and queue
            management with QuickMed.
          </p>

          <Link
            href="/register"
            className="inline-flex items-center gap-2 bg-white text-blue-600 hover:bg-blue-50 px-8 py-4 rounded-2xl font-bold mt-10 transition"
          >
            Launch QuickMed
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contact"
        className="border-t border-slate-100 py-10 px-6"
      >
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="font-black text-xl text-slate-900">
              QuickMed
            </h3>

            <p className="text-slate-500 text-sm mt-1">
              Blockchain-Enabled Healthcare Platform
            </p>
          </div>

          <div className="text-sm text-slate-500">
            © 2026 NexaCore Technologies Ltd. All rights reserved.
          </div>
        </div>
      </footer>
    </main>
  )
}
