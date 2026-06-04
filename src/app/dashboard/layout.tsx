import { BottomNav } from '@/components/BottomNav'

export default function PatientLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <BottomNav />
    </>
  )
}
