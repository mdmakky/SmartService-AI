#!/bin/bash

echo "🚀 Starting SmartService AI Platform..."
echo ""

# Check if database exists
if [ ! -f "backend/smartservice.db" ]; then
    echo "📊 Database not found! Creating database..."
    cd backend
    python3 -c "from app.database import init_db, populate_fake_data; init_db(); populate_fake_data()"
    cd ..
    echo "✅ Database created with 22 users and 51 providers"
    echo ""
fi

# Start backend
echo "🔧 Starting Backend Server on port 8000..."
cd backend
uvicorn app.main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

echo "⏳ Waiting for backend to start..."
sleep 4

# Check if backend is running
if curl -s http://localhost:8000/ > /dev/null 2>&1; then
    echo "✅ Backend is running!"
else
    echo "❌ Backend failed to start. Check for errors above."
    exit 1
fi

echo ""
echo "📝 Test Credentials:"
echo "   Admin:    admin@smartservice.ai / admin123"
echo "   User:     user@test.com / pass123"  
echo "   Provider: provider@test.com / pass123"
echo ""
echo "🌐 Backend API: http://localhost:8000"
echo "🎨 Frontend: Start with 'cd frontend && npm run dev'"
echo ""
echo "Press Ctrl+C to stop the backend server"
echo ""

# Wait for user to stop
wait $BACKEND_PID
