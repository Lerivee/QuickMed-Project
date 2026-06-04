# QuickMed - Hospital Appointment & Queue Management System

A fully functional full-stack web application for managing hospital appointments, patient queues, and blockchain-verified payments with PWA support.

## ✨ Features

### Patient Features
- **Register & Login** - Secure email/password authentication via Supabase
- **Book Appointments** - Select doctor, date, and time slot
- **Queue Management** - Auto-generated queue numbers with real-time updates
- **QR Code Check-in** - Unique QR code per appointment for verification
- **Blockchain Verification** - Simulated blockchain hash for appointment security
- **Appointment History** - View all past and upcoming appointments
- **Payment Gateway** - Blockchain-verified payment processing with instant confirmation
- **Real-time Notifications** - Live updates on appointment status changes
- **Profile Management** - View and manage account details

### Admin Features
- **Dashboard Analytics** - View stats: total, pending, confirmed, completed appointments
- **Appointment Management** - View all appointments with one-tap status updates
- **Queue Monitoring** - Real-time queue view by doctor and date
- **Doctor Management** - Add and manage doctors with specializations
- **Blockchain Verification** - Verify appointment transaction hashes

### Technical Features
- **PWA (Progressive Web App)** - Installable on mobile with offline support
- **Real-time Sync** - Supabase Realtime for live updates
- **Responsive Design** - Mobile-first, works on all devices
- **Blockchain Simulation** - Unique TXN hashes for each appointment
- **Service Worker** - Offline caching for dashboard and history
- **Role-based Access** - Patient vs Admin routing and permissions

## 🛠 Tech Stack

- **Frontend**: Next.js 16 (App Router), React 18, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: Supabase PostgreSQL with Row Level Security (RLS)
- **Authentication**: Supabase Auth (email/password)
- **Real-time**: Supabase Realtime
- **Icons**: Lucide React
- **QR Codes**: qrcode npm package
- **PWA**: Custom Service Worker + manifest.json

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase account (free tier works)

### Installation

```bash
# Install dependencies
npm install

# Create .env.local with Supabase credentials
cp .env.example .env.local

# Add your Supabase URL and Anon Key to .env.local
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the app.

## 📱 Preview & Testing Guide

### 1️⃣ Register as Patient

```
URL: http://localhost:3000/register
- Name: John Patient
- Email: patient@example.com
- Password: password123
- Role: Patient
→ Auto-redirects to /dashboard
```

### 2️⃣ Patient Dashboard
- See greeting, upcoming appointments count
- Quick "Book Appointment" card
- Upcoming appointments list
- Bottom navigation with tabs: Home, Book, History, Profile

### 3️⃣ Book Appointment
- Select from 5 pre-seeded doctors
- Pick date and time slot
- Get instant confirmation with:
  - Queue number (#1-#N based on doctor & date)
  - QR code for check-in
  - Blockchain transaction hash (TXN-0x...)

### 4️⃣ View Appointment History
- See all appointments sorted by date
- Filter by status or click on any appointment
- View full details with QR code and blockchain hash

### 5️⃣ Make a Payment (Blockchain)
- Go to `/payment` or click "Pay" on appointment
- Test card: `4532 1234 5678 9010` (any future expiry, any CVV)
- See success screen with blockchain transaction hash
- Auto-redirects to dashboard

### 6️⃣ Get Real-time Notifications
- Admin updates your appointment status
- Bell icon appears at bottom-right
- Notification toasts auto-dismiss after 5 seconds
- Unread count shown on bell icon

### 7️⃣ Register as Admin

```
URL: http://localhost:3000/register
- Name: Admin User
- Email: admin@example.com
- Password: password123
- Role: Admin
→ Auto-redirects to /admin
```

### 8️⃣ Admin Dashboard
- View 4 stat cards: Total, Pending, Confirmed, Completed
- Quick navigation to Appointments, Queue, Doctors
- Recent activity feed

### 9️⃣ Manage Appointments
- `/admin/appointments` - View all with status filter
- One-click actions: Confirm → Complete → Mark Done
- Cancel button for any status
- See blockchain hash for each

### 🔟 Queue Management
- `/admin/queue` - Pick date with date picker
- View appointments grouped by doctor
- See queue order, time, and blockchain hash
- Real-time updates

### 1️⃣1️⃣ Manage Doctors
- `/admin/doctors` - See 5 pre-seeded doctors
- Add new doctors with name + specialization
- Appears immediately in patient booking

## 📦 Test Data

**Pre-seeded Doctors:**
1. Dr. Sarah Johnson - General Practice
2. Dr. Michael Chen - Cardiology
3. Dr. Emily Rodriguez - Pediatrics
4. Dr. David Kim - Orthopedics
5. Dr. Lisa Thompson - Dermatology

## 🔐 Security Features

✅ Row Level Security (RLS) on all tables  
✅ Supabase Auth with password hashing  
✅ Role-based access control  
✅ Server-side API validation  
✅ HTTPS-only service worker  

## 📱 Install as PWA

**iOS:**
1. Open http://localhost:3000 in Safari
2. Tap Share → Add to Home Screen
3. Name: QuickMed

**Android:**
1. Open http://localhost:3000 in Chrome
2. Tap Menu (⋮) → Install app
3. Tap Install

## 🧪 API Testing

```bash
# Verify appointment blockchain hash
curl http://localhost:3000/api/blockchain/verify/TXN-0xXXXXXXXX

# Expected response:
# {
#   "verified": true,
#   "txHash": "TXN-0xXXXXXXXX",
#   "appointmentId": "...",
#   "status": "pending",
#   "date": "2026-06-15",
#   "doctor": { "name": "Dr. Sarah Johnson" }
# }
```

## 📊 Project Structure

```
/src
  /app
    /api              - API routes
    /admin            - Admin pages
    /book             - Book appointment
    /dashboard        - Patient dashboard
    /history          - Appointment history
    /payment          - Payment gateway
    /profile          - Profile page
    /login            - Login
    /register         - Register
  /components
    NotificationCenter.tsx    - Real-time notifications
    BottomNav.tsx             - Mobile navigation
    AuthProvider.tsx          - Auth context
  /lib
    /supabase         - Supabase clients
    types.ts          - TypeScript types
    utils.ts          - Utilities
```

## 🚀 Deploy to Vercel

```bash
npm run build
git push origin main
# Then connect to Vercel dashboard and add env vars
```

## 📖 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Supabase Docs](https://supabase.com/docs)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
"# QuickMed-Project" 
"# QuickMed-Project" 
