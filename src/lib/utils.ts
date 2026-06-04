export function generateBlockchainHash(): string {
  const chars = '0123456789ABCDEF'
  let hash = 'TXN-0x'
  for (let i = 0; i < 8; i++) {
    hash += chars[Math.floor(Math.random() * chars.length)]
  }
  return hash
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'short',
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}

export function getStatusColor(status: string): string {
  switch (status) {
    case 'confirmed': return 'text-green-600 bg-green-50'
    case 'completed': return 'text-blue-600 bg-blue-50'
    case 'cancelled': return 'text-red-600 bg-red-50'
    default: return 'text-yellow-600 bg-yellow-50'
  }
}

export const TIME_SLOTS = [
  '08:00', '08:30', '09:00', '09:30', '10:00', '10:30',
  '11:00', '11:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30',
]
