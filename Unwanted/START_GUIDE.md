# SmartService AI - Quick Start Guide

## 🚀 Starting the Application

### Easy Method (Recommended)
Simply run the start script:
```bash
cd /home/muse-matrix/Desktop/Solveo/smartservice-ai
./start-all.sh
```

This will:
- ✅ Automatically start the backend server (FastAPI on port 8000)
- ✅ Automatically start the frontend server (Vite on port 5173)
- ✅ Install dependencies if needed
- ✅ Show live logs
- ✅ Handle existing processes on ports

### Stopping the Application
To stop all servers:
```bash
./stop-all.sh
```

Or press `Ctrl+C` in the terminal where start-all.sh is running.

---

## 📍 Access Points

| Service | URL | Purpose |
|---------|-----|---------|
| **Frontend** | http://localhost:5173 | Main application UI |
| **Backend API** | http://127.0.0.1:8000 | REST API endpoints |
| **API Docs** | http://127.0.0.1:8000/docs | Interactive API documentation |

---

## 👤 Demo Credentials

### Admin Account
- Email: `admin@smartservice.ai`
- Password: `admin123`
- Access: Full admin dashboard, user management, provider management

### Provider Accounts
1. **CleanPro Services** (Recommended for demo)
   - Email: `provider@smartservice.ai`
   - Password: `provider123`
   - Features: Complete profile with 12 bookings, reviews, portfolio

2. **ElectroFix Solutions**
   - Email: `electrician@demo.com`
   - Password: `demo123`

3. **PlumbPro Services**
   - Email: `plumber@demo.com`
   - Password: `demo123`

4. **QuickFix Repairs**
   - Email: `repair@demo.com`
   - Password: `demo123`

### User Account
- Email: `user@smartservice.ai`
- Password: `user123`
- Access: Browse services, book providers, leave reviews

---

## 🛠️ Manual Start (Alternative Method)

### Start Backend
```bash
cd backend
PYTHONPATH=/home/muse-matrix/Desktop/Solveo/smartservice-ai/backend \
python3 -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000
```

### Start Frontend
```bash
cd frontend
npm run dev
```

---

## 📋 Troubleshooting

### Port Already in Use
The start script automatically kills existing processes on ports 8000 and 5173. If you encounter issues:
```bash
# Manually free ports
lsof -ti:8000 | xargs kill -9
lsof -ti:5173 | xargs kill -9
```

### Dependencies Not Installed

**Backend:**
```bash
cd backend
python3 -m venv venv
source venv/bin/activate
pip install -r requirements.txt
```

**Frontend:**
```bash
cd frontend
npm install
```

### View Logs
```bash
# Backend logs
tail -f /tmp/smartservice-backend.log

# Frontend logs
tail -f /tmp/smartservice-frontend.log
```

### Process Information
The script saves process IDs to:
- `/tmp/smartservice-backend.pid`
- `/tmp/smartservice-frontend.pid`

---

## 🎯 Quick Demo Flow

1. Start the application: `./start-all.sh`
2. Open browser: http://localhost:5173
3. Login as provider: `provider@smartservice.ai` / `provider123`
4. View dashboard with bookings, stats, and AI features
5. Check out the professional Navbar and ProviderProfile
6. Login as admin to see admin dashboard

---

## 📁 Project Structure

```
smartservice-ai/
├── start-all.sh          ← Start everything
├── stop-all.sh           ← Stop everything
├── backend/
│   ├── app/
│   │   ├── main.py       ← FastAPI application
│   │   ├── ai_engine.py  ← 4 AI engines
│   │   └── routers/      ← API endpoints
│   └── requirements.txt
└── frontend/
    ├── src/
    │   ├── pages/        ← React pages
    │   └── components/   ← React components
    └── package.json
```

---

## 🤖 AI Features Included

1. **AI Matching Engine** - Smart provider-job matching
2. **Fraud Detection Engine** - Review pattern analysis
3. **Demand Forecast Engine** - Time-series prediction
4. **Reputation Engine** - Multi-factor scoring
5. **Live Activity Feed** - Real-time platform activity
6. **Smart Price Calculator** - Dynamic AI pricing
7. **Job Duration Estimator** - ML time prediction

---

## 💡 Tips

- The start script shows live backend logs by default
- Use `Ctrl+C` to gracefully stop all servers
- Check `/tmp/smartservice-*.log` files for debugging
- API documentation is available at http://127.0.0.1:8000/docs

**Happy coding! 🚀**
