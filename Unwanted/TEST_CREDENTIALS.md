# 🎯 SmartService AI - Test Credentials & Access Guide

## 📋 Quick Access Credentials

### 👑 Admin Account
- **Email:** `admin@smartservice.ai`
- **Password:** `admin123`
- **Access:** Full platform control, user/provider management, fraud detection
- **Dashboard:** `/admin`

### 👤 User Account (Test)
- **Email:** `user@test.com`
- **Password:** `pass123`
- **Access:** Browse providers, make bookings, view booking history
- **Dashboard:** `/` (home page)

### 💼 Provider Account (Test)
- **Email:** `provider@test.com`
- **Password:** `pass123`
- **Access:** View bookings, manage services, see reviews
- **Dashboard:** `/provider`

---

## 📚 Additional Test Users (All use password: `pass123`)

1. **fahim@example.com** - Fahim Ahmed (Dhanmondi, Dhaka)
2. **anika@example.com** - Anika Tabassum (Banani, Dhaka)
3. **mushfiq@example.com** - Mushfiqur Rahman (Uttara, Dhaka)
4. **arafat@example.com** - Arafatuzzaman (Mirpur, Dhaka)
5. **nusrat@example.com** - Nusrat Jahan (Mohakhali, Dhaka)
6. **raihan@example.com** - Raihan Islam (Bashundhara, Dhaka)
7. **sadia@example.com** - Sadia Rahman (Agrabad, Chittagong)
8. **tanvir@example.com** - Tanvir Hossain (Zindabazar, Sylhet)
9. **farzana@example.com** - Farzana Akter (Boalia, Rajshahi)
10. **imran@example.com** - Imran Khan (Sonadanga, Khulna)

... and 10 more users in the database!

---

## 🔐 Role-Based Features

### Admin Features (/admin)
✅ **FULL PLATFORM CONTROL - Complete Access to All Information**

**User Management:**
- View all 22 users with complete details (ID, name, email, phone, address)
- See total bookings per user
- Ban/unban users with confirmation dialogs
- View account creation dates and status
- Access to all personal information

**Provider Management:**
- View all 51 providers with comprehensive details
- **Contact Information:** Phone numbers and email addresses for every provider
- **Business Details:** Category, location, hourly rates, experience years
- **Performance Metrics:** Rating, total jobs, reputation score (0-100), badge level
- **Activity Data:** Total bookings, total reviews
- Ban/unban providers with confirmation dialogs
- See provider bio and full profile

**Security & Monitoring:**
- Real-time fraud detection alerts with severity levels (high/medium/low)
- Provider-specific fraud reports
- Platform-wide security status

**Analytics Dashboard:**
- Total users (active vs banned)
- Total providers (active vs banned)
- Platform revenue from all bookings
- Booking statistics (pending, confirmed, completed, cancelled)
- Today's activity (new bookings, new signups)
- Average provider rating across platform

**Admin Actions Available:**
- Ban/Unban users (prevents new bookings)
- Ban/Unban providers (removes from search, blocks new bookings)
- View all platform statistics
- Monitor fraud alerts
- Access all contact information
- Full read access to entire platform database

### User Features (/)
✅ Browse service providers by category
✅ Search and filter providers
✅ View provider ratings and reviews
✅ Create service bookings
✅ View booking history
✅ AI-powered provider recommendations

### Provider Features (/provider)
✅ View incoming booking requests
✅ Manage bookings (accept/reject)
✅ See customer reviews
✅ Track earnings and performance metrics
✅ Update availability status

---

## 🗄️ Database Stats

- **Total Users:** 22 (20 regular + 1 admin + 1 test provider account)
- **Total Providers:** 51 businesses across 7 categories
- **Total Bookings:** 200 bookings with various statuses
- **Service Categories:**
  - 🧹 Cleaning
  - 🔧 Plumbing
  - ⚡ Electrical
  - ❄️ AC Repair
  - 🎨 Painting
  - 🪚 Carpentry
  - 🐛 Pest Control

---

## 🚀 How to Test

### 1. Start Backend Server
```bash
cd smartservice-ai/backend
uvicorn app.main:app --reload --port 8000
```

**Wait for:** "Application startup complete" message

**Verify it's running:**
```bash
curl http://localhost:8000/
# Should return: {"message": "SmartService AI Backend API", ...}
```

### 2. Start Frontend
```bash
cd smartservice-ai/frontend
npm run dev
```

### 3. Test Provider Search (IMPORTANT FIX)
If you see "No providers found":
1. Make sure backend is running (check step 1)
2. Database should have 51 providers
3. Try selecting different categories (cleaning, plumbing, electrical, etc.)
4. Backend auto-reloads when code changes - may need 2-3 seconds

**Quick Database Check:**
```bash
cd smartservice-ai/backend
python3 -c "from app.database import get_db; conn = get_db(); cursor = conn.cursor(); cursor.execute('SELECT COUNT(*) as c FROM providers'); print(f'Providers: {cursor.fetchone()[0]}')"
```

### 3. Test Admin Workflow
1. Go to `http://localhost:5173/login`
2. Select "Admin" user type
3. Enter: `admin@smartservice.ai` / `admin123`
4. You'll be redirected to `/admin`
5. Try these actions:
   - Click "Users" tab → See all 22 users
   - Ban a user (click "Ban" button)
   - Check "Providers" tab → See all 51 providers
   - View "Fraud Alerts" tab → See security alerts
   - Click "Overview" → See platform stats

### 4. Test User Workflow
1. Logout from admin
2. Go to `/login`
3. Select "User" type
4. Enter: `user@test.com` / `pass123`
5. Browse providers and make a booking

### 5. Test Provider Workflow
1. Go to `/login`
2. Select "Provider" type
3. Enter: `provider@test.com` / `pass123`
4. View your provider dashboard

---

## 🛠️ API Endpoints

### Admin Endpoints (New!)
- `GET /admin/stats` - Platform statistics
- `GET /admin/users/all` - All users with booking counts
- `GET /admin/providers/all` - All providers with stats
- `PUT /admin/users/{id}/ban` - Ban/unban user
- `PUT /admin/providers/{id}/ban` - Ban/unban provider
- `GET /admin/fraud-alerts` - All fraud alerts

### Authentication
- `POST /auth/login` - Login with email, password, user_type
- `POST /auth/register` - Register new user

### Bookings
- `POST /bookings/create` - Create booking
- `GET /bookings/user/{id}` - User's bookings
- `GET /bookings/provider/{id}` - Provider's bookings
- `PUT /bookings/{id}` - Update booking status

### AI Features
- `GET /ai/match` - AI-powered provider matching
- `GET /ai/fraud-detection` - Platform-wide fraud scan
- `POST /ai/fraud-check` - Check specific provider
- `GET /ai/reputation/{id}` - Provider reputation analysis
- `GET /ai/analytics/platform` - Platform analytics

---

## 🎨 Color Scheme
- Primary: Blue (#2563EB) → Cyan (#0891B2) → Teal (#0D9488)
- Admin: Teal → Emerald → Green
- Cards use gradient overlays for modern look

---

## ✅ Completed Features

1. ✅ Real SQLite database (not mock data)
2. ✅ 22 test users + 51 providers + 200 bookings
3. ✅ Password hashing (SHA256)
4. ✅ Role-based authentication (user/provider/admin)
5. ✅ Admin dashboard with user/provider management
6. ✅ Ban/unban functionality
7. ✅ Fraud detection system
8. ✅ Platform analytics and stats
9. ✅ Session management with localStorage
10. ✅ Role-based redirects after login

---

## 🎯 Ready for Hackathon Demo!

Your platform is now fully functional with:
- Complete database backend
- Role-based access control  
- Admin management portal
- Real authentication system
- AI-powered features (matching, fraud detection, analytics)

**Demo Flow Suggestion:**
1. Show admin logging in → managing users/providers
2. Show user browsing and booking services
3. Highlight AI fraud detection catching suspicious activity
4. Show platform analytics and growth metrics

Good luck with your hackathon! 🚀
