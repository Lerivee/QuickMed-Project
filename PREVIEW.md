# QuickMed - Complete User Guide & Preview

## 🎯 Quick Navigation

Start here based on what you want to test:

### 👤 I want to test as a Patient
→ Go to [Patient Testing Guide](#-patient-testing-guide)

### 👨‍💼 I want to test as an Admin
→ Go to [Admin Testing Guide](#-admin-testing-guide)

### 📱 I want to install the PWA
→ Go to [PWA Installation](#-pwa-progressive-web-app)

### 💳 I want to test payments
→ Go to [Payment Gateway Testing](#-payment-gateway-testing)

### 🔔 I want to see real-time notifications
→ Go to [Real-time Notifications](#-real-time-notifications)

---

## 🚀 Getting Started (5 minutes)

### Step 1: Start the Development Server

```bash
npm run dev
```

The app will be running at **http://localhost:3000**

### Step 2: Register Your First Account

1. Visit http://localhost:3000 (auto-redirects to /login)
2. Click "Create Account" at the bottom
3. Fill in:
   - **Name**: John Doe (or your name)
   - **Email**: john@example.com (any email)
   - **Password**: password123 (min 6 chars)
   - **Role**: Patient (or Admin to test admin features)
4. Click "Create Account"
5. ✅ You're logged in!

---

## 👤 Patient Testing Guide

### Overview
Patients can book appointments, view their queue number, get QR codes, and pay online with blockchain verification.

### Step 1: View Your Dashboard

**Route**: http://localhost:3000/dashboard

You'll see:
- **Greeting** - "Good [morning/afternoon/evening], John"
- **Stat cards** - "Upcoming: 0" and "Today: 0"
- **Quick Book** button
- **Upcoming appointments** section (empty for new account)

### Step 2: Book Your First Appointment

1. Click the **"Book Appointment"** card or tap **"Book"** in bottom nav
2. **Route**: http://localhost:3000/book

**Select a Doctor:**
- Choose from 5 doctors:
  - Dr. Sarah Johnson (General Practice)
  - Dr. Michael Chen (Cardiology)
  - Dr. Emily Rodriguez (Pediatrics)
  - Dr. David Kim (Orthopedics)
  - Dr. Lisa Thompson (Dermatology)

**Pick a Date:**
- Any date today or in the future

**Choose Time Slot:**
- 8 AM to 4:30 PM (16 slots)
- Pick any time (shows available slots grid)

**Confirm:**
- Click "Confirm Appointment"
- Processing...
- ✅ Redirects to appointment details page

### Step 3: View Your Appointment Details

**Route**: http://localhost:3000/appointment/[id]

You'll see:

**1. Success Banner**
```
✓ Appointment Booked!
Your slot has been reserved
```

**2. Appointment Card (Dark Blue Header)**
```
QUEUE NUMBER
#3
(auto-generated: patient 3 for this doctor today)

Doctor: Dr. Sarah Johnson
Specialization: General Practice
Date: Mon, Jun 16, 2025
Time: 10:00 AM
Status: pending (green badge)
```

**3. QR Code Section**
```
📱 Check-in QR Code
[Large QR code image]
Show this at the hospital reception
```

**4. Blockchain Verification**
```
🔗 Blockchain Verification
TXN-0xA93F21BC (unique hash)
✓ Blockchain Verified ✔
(Verified after 1 second)
```

### Step 4: View Appointment History

1. Tap **"History"** in bottom nav
2. **Route**: http://localhost:3000/history

You'll see:
- List of all your appointments (sorted by newest first)
- Each card shows:
  - Date badge
  - Doctor name
  - Time & queue number
  - Status badge (pending/confirmed/completed/cancelled)
- Click any appointment to view details

### Step 5: Make a Payment (Blockchain Gateway)

1. From appointment details, click **"Pay"** (or visit /payment directly)
2. **Route**: http://localhost:3000/payment

**Payment Form:**
```
Price Breakdown:
- Consultation Fee: $50.00
- Processing Fee: $2.50
---
Total: $52.50
```

**Test Card Details:**
- Card Number: `4532 1234 5678 9010`
- Expiry: Any future date (e.g., 12/26)
- CVV: Any 3 digits (e.g., 123)

**Click "Pay $52.50":**
- Processing animation (2 seconds)
- ✅ Success screen with blockchain transaction hash
- Auto-redirects to dashboard

### Step 6: View Your Profile

1. Tap **"Profile"** in bottom nav
2. **Route**: http://localhost:3000/profile

You'll see:
- Avatar circle with icon
- Your name
- Your email
- Account type badge (Patient/Admin)
- Created date
- **Sign Out** button

### Step 7: Receive Real-time Notifications

1. Keep your patient dashboard open
2. In another tab, login as **Admin**
3. Go to `/admin/appointments`
4. Find your appointment and click "Confirm"
5. **Back on patient tab**: 
   - 🔔 Bell icon appears at bottom-right
   - Toast notification: "Appointment Updated - Your appointment status is now confirmed"
   - Notification panel shows history

---

## 👨‍💼 Admin Testing Guide

### Overview
Admins can view all appointments, manage queue, add doctors, and update appointment statuses.

### Login as Admin

**Route**: http://localhost:3000/register

- **Name**: Admin User
- **Email**: admin@example.com
- **Password**: password123
- **Role**: Admin

✅ Auto-redirects to `/admin`

### Step 1: Admin Dashboard

**Route**: http://localhost:3000/admin

**What you see:**

1. **Header**
   ```
   Admin Panel
   QuickMed Dashboard
   ```

2. **Four Stat Cards**
   - **Total**: Count of all appointments
   - **Pending** (yellow): Appointments waiting confirmation
   - **Confirmed** (green): Confirmed appointments
   - **Completed** (slate): Completed appointments

3. **Quick Navigation (3 cards)**
   - 📋 Appointments → `/admin/appointments`
   - 🔢 Queue → `/admin/queue`
   - 👨‍⚕️ Doctors → `/admin/doctors`

4. **Recent Activity Feed**
   - Shows last 5 appointments
   - Patient name, doctor, date
   - Status badges

### Step 2: Manage All Appointments

**Route**: http://localhost:3000/admin/appointments

**Features:**

1. **Status Filter Buttons** (Top)
   - `all` | `pending` | `confirmed` | `completed` | `cancelled`
   - Click to filter appointments

2. **Appointment Cards** (Each shows)
   ```
   Patient: John Doe
   Doctor: Dr. Sarah Johnson
   Date: Mon, Jun 16, 2025 · 10:00 AM · Q#3
   
   Status: pending
   
   Blockchain Hash: TXN-0xA93F21BC
   
   [Confirm] [Cancel]  (or other actions based on status)
   ```

3. **Status Workflow**
   - `pending` → Click "Confirm" (green button)
   - `confirmed` → Click "Complete" (blue button)
   - Any status → Click "Cancel" (red button)
   - `completed` → No buttons (terminal state)

### Step 3: Monitor Queue

**Route**: http://localhost:3000/admin/queue

**How it works:**

1. **Date Picker** (Top)
   - Select any date
   - Default: today

2. **Queue Groups** (One per doctor)
   - Doctor name and specialization
   - Patient count badge (e.g., "3 patients")

3. **Queue Items** (Under each doctor)
   ```
   #1 - 08:00 AM - TXN-0x... - pending
   #2 - 09:30 AM - TXN-0x... - confirmed
   #3 - 10:00 AM - TXN-0x... - pending
   ```

**Real-time Updates:**
- When you change a date, appointments refresh
- Shows all appointments for that doctor on that day

### Step 4: Manage Doctors

**Route**: http://localhost:3000/admin/doctors

**Pre-seeded Doctors:**
1. Dr. Sarah Johnson - General Practice
2. Dr. Michael Chen - Cardiology
3. Dr. Emily Rodriguez - Pediatrics
4. Dr. David Kim - Orthopedics
5. Dr. Lisa Thompson - Dermatology

**Add a New Doctor:**
1. Click **"+"** button (top-right)
2. Form appears:
   ```
   Add New Doctor
   - Doctor name (e.g. Dr. Jane Smith)
   - Specialization (e.g. Surgery)
   [Add Doctor] button
   ```
3. Fill in and click "Add Doctor"
4. New doctor appears in list immediately
5. Available for patients to book right away!

---

## 🔔 Real-time Notifications

### How It Works

Real-time notifications update instantly when an admin changes an appointment status.

### Test Real-time Notifications

**Setup (2 browser tabs/windows):**

1. **Tab 1**: Login as patient
   - Go to `/dashboard` or `/history`
   - Leave it open

2. **Tab 2**: Login as admin
   - Go to `/admin/appointments`

**Trigger Notification:**

1. In **Tab 2 (Admin)**:
   - Find a pending appointment
   - Click "Confirm"

2. In **Tab 1 (Patient)** - You'll see:
   - 🔔 Bell icon appears at bottom-right with red dot
   - Toast notification pops up:
     ```
     Appointment Updated
     Your appointment status is now confirmed
     ```
   - Toast auto-dismisses after 5 seconds

3. Click the **bell icon** to see:
   - Notification panel opens
   - Shows all notifications with timestamps
   - Click notification to mark as read

---

## 💳 Payment Gateway Testing

### Overview

QuickMed includes a blockchain-verified payment gateway. Each payment generates a unique blockchain transaction hash.

### Route

**URL**: http://localhost:3000/payment

### Test Payment

**Step 1: Fill in Card Details**
```
Card Number:  4532 1234 5678 9010
Expiry Date:  12/26 (or any future date)
CVV:          123 (any 3 digits)
```

**Step 2: Click "Pay $52.50"**
- Button shows loading state
- "Processing Payment..." message

**Step 3: Success Screen**
After 2 seconds, you'll see:
```
✓ Payment Successful
Your appointment has been confirmed

Transaction Hash:
0x4a3c5f9e8b2d1a7c6e4f3b2a9d5c1e8f

Redirecting to dashboard...
```

**Step 4: Verify Transaction**

You can verify the blockchain hash via API:

```bash
curl http://localhost:3000/api/blockchain/verify/0x4a3c5f9e8b2d1a7c6e4f3b2a9d5c1e8f
```

Response:
```json
{
  "verified": true,
  "txHash": "0x4a3c5f9e8b2d1a7c6e4f3b2a9d5c1e8f",
  "appointmentId": "550e8400-e29b-41d4-a716-446655440000",
  "status": "pending",
  "date": "2026-06-16",
  "time": "10:00",
  "doctor": {
    "name": "Dr. Sarah Johnson"
  }
}
```

---

## 📱 PWA (Progressive Web App)

### Installation

#### iOS (Safari)

1. Open http://localhost:3000 in **Safari** (not Chrome)
2. Tap the **Share** button (bottom menu)
3. Tap **"Add to Home Screen"**
4. Name: **QuickMed** (or leave default)
5. Tap **"Add"**
6. App icon appears on home screen!

#### Android (Chrome)

1. Open http://localhost:3000 in **Chrome**
2. Tap the **Menu** button (three dots, top-right)
3. Tap **"Install app"**
4. Confirm
5. App icon appears on home screen!

### Offline Features

**Works Offline:**
- Dashboard page (appointments cached)
- History page (appointment list cached)
- Basic navigation

**Requires Online:**
- Real-time updates
- Booking new appointments
- Admin functions
- Payments

### PWA Features Visible

- ✅ App name in header: "QuickMed"
- ✅ Blue theme color (`#1d4ed8`)
- ✅ App icon (192x192 and 512x512)
- ✅ Full-screen layout (no browser chrome when installed)
- ✅ Bottom navigation like native app
- ✅ Service worker for caching

---

## 🧪 Troubleshooting

### App won't load
```
Clear cache: Cmd+Shift+Delete (Chrome) or ⌘+Option+I → Cmd+Shift+Delete (Safari)
Try incognito/private mode
Check console for errors: F12 → Console tab
```

### Can't login
```
Check .env.local has:
- NEXT_PUBLIC_SUPABASE_URL
- NEXT_PUBLIC_SUPABASE_ANON_KEY

If using test credentials, make sure you registered first
```

### Notifications not working
```
Check both tabs are signed in with different accounts
Wait 1-2 seconds for real-time connection
Check browser console for Supabase Realtime errors
```

### QR code not displaying
```
Try refreshing the page
Check if browser allows data URLs (most do)
Open appointment in incognito mode
```

### Payment keeps processing
```
This is expected - simulated delay is 2 seconds
Don't close tab during payment
If stuck, refresh and try again
```

---

## 📊 Data Flow

```
Patient Flow:
1. Register/Login → Auth (Supabase)
2. Browse doctors → GET /api/doctors
3. Book appointment → POST /api/appointments
4. View QR + Blockchain → Display in UI
5. Make payment → /payment page
6. Receive notification ← Supabase Realtime

Admin Flow:
1. Login as admin
2. View stats → Query appointments count
3. Update status → PATCH /api/appointments/[id]
4. Add doctor → POST /api/doctors
5. Monitor queue → Live appointments display
```

---

## 🔐 Security

All patient data is protected by Row Level Security (RLS):
- ✅ Patients can only see their own appointments
- ✅ Admins can see all appointments
- ✅ Passwords are hashed by Supabase Auth
- ✅ API calls validated on server
- ✅ Session tokens expire after 24 hours

---

## 📞 Common Questions

**Q: Can I test with real payments?**
A: No, payment gateway is simulated. No actual charges made.

**Q: Can I use multiple browser tabs?**
A: Yes! Perfect for testing real-time notifications with patient + admin tabs.

**Q: How many doctors can I add?**
A: Unlimited! Add as many as you need.

**Q: Can I delete appointments?**
A: Can cancel them (status = cancelled), but not permanently delete.

**Q: Does PWA work on desktop?**
A: Not recommended (mobile-focused), but Firefox allows installation.

---

## 🎓 Learning Resources

- [Next.js App Router](https://nextjs.org/docs/app)
- [Supabase Docs](https://supabase.com/docs)
- [TailwindCSS](https://tailwindcss.com/docs)
- [React Hooks](https://react.dev/reference/react)

Happy testing! 🚀
