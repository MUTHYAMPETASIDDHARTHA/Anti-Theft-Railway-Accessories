## Anti-Theft Railway Accessories (Next.js 15)

RFID-based monitoring for railway linens. Built with Next.js App Router, Tailwind, shadcn-style components, NextAuth, Mongoose, and MongoDB.

### Tech Stack
- Next.js 15 (App Router) + React 18
- Tailwind CSS, lucide-react icons
- MongoDB + Mongoose
- NextAuth (Credentials, JWT) with Admin/Staff roles
- Recharts for charts, SWR for realtime polling

### Setup
1. Clone and install:
```bash
npm install
```
2. Create `.env.local` with:
```
MONGODB_URI=mongodb://localhost:27017
MONGODB_DB=anti_theft_railway
NEXTAUTH_URL=http://localhost:3000
NEXTAUTH_SECRET=your-strong-secret
SEED_ADMIN_PASSWORD=admin123
```
3. Seed data:
```bash
npm run seed
```
4. Start dev server:
```bash
npm run dev
```

### Accounts
- admin: `admin@railway.in` / `admin123`
- staff: `staff@railway.in` / `admin123`

### Arduino HTTP POST
POST `http://localhost:3000/api/rfid-event`
```json
{
  "tagID": "RFID12345",
  "status": "Unauthorized Exit",
  "coach": "B2",
  "timestamp": "2025-11-04T20:30:00Z"
}
```

### Notes
- Add a small sound file `public/alarm.mp3` for the alert buzzer.
- For deployment (Vercel/Railway/Render), set the same env vars.


