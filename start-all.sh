#!/bin/bash

# SmartService AI - Start Script
# This script starts both backend and frontend servers

echo "🚀 Starting SmartService AI..."
echo "================================"

# Get the script's directory
SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"

# Color codes for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to check if port is in use
check_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        return 0
    else
        return 1
    fi
}

# Function to kill process on port
kill_port() {
    if check_port $1; then
        echo -e "${YELLOW}⚠️  Port $1 is already in use. Killing existing process...${NC}"
        lsof -ti:$1 | xargs kill -9 2>/dev/null
        sleep 1
    fi
}

# Check and kill existing processes on ports 8000 and 5173
kill_port 8000
kill_port 5173

echo ""
echo -e "${BLUE}📦 Step 1: Starting Backend Server (FastAPI)${NC}"
echo "-------------------------------------------"

# Start backend
cd "$SCRIPT_DIR/backend"

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo -e "${YELLOW}Creating virtual environment...${NC}"
    python3 -m venv venv
fi

# Activate virtual environment and start backend
source venv/bin/activate 2>/dev/null || . venv/bin/activate

# Install requirements if needed
if [ ! -f "venv/.installed" ]; then
    echo -e "${YELLOW}Installing Python dependencies...${NC}"
    pip install -r requirements.txt
    touch venv/.installed
fi

# Start backend in background
echo -e "${GREEN}✓ Starting FastAPI server on http://127.0.0.1:8000${NC}"
PYTHONPATH="$SCRIPT_DIR/backend" python3 -m uvicorn app.main:app --reload --host 127.0.0.1 --port 8000 > /tmp/smartservice-backend.log 2>&1 &
BACKEND_PID=$!

# Wait for backend to start
echo "Waiting for backend to start..."
sleep 3

if check_port 8000; then
    echo -e "${GREEN}✓ Backend is running (PID: $BACKEND_PID)${NC}"
else
    echo -e "${RED}✗ Backend failed to start. Check logs: /tmp/smartservice-backend.log${NC}"
    exit 1
fi

echo ""
echo -e "${BLUE}🎨 Step 2: Starting Frontend Server (Vite + React)${NC}"
echo "-------------------------------------------"

# Start frontend
cd "$SCRIPT_DIR/frontend"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing npm dependencies...${NC}"
    npm install
fi

# Start frontend in background
echo -e "${GREEN}✓ Starting Vite dev server on http://localhost:5173${NC}"
npm run dev > /tmp/smartservice-frontend.log 2>&1 &
FRONTEND_PID=$!

# Wait for frontend to start
echo "Waiting for frontend to start..."
sleep 4

if check_port 5173; then
    echo -e "${GREEN}✓ Frontend is running (PID: $FRONTEND_PID)${NC}"
else
    echo -e "${RED}✗ Frontend failed to start. Check logs: /tmp/smartservice-frontend.log${NC}"
    kill $BACKEND_PID 2>/dev/null
    exit 1
fi

echo ""
echo -e "${GREEN}================================${NC}"
echo -e "${GREEN}✅ SmartService AI is running!${NC}"
echo -e "${GREEN}================================${NC}"
echo ""
echo -e "${BLUE}📍 Access Points:${NC}"
echo -e "   Frontend: ${GREEN}http://localhost:5173${NC}"
echo -e "   Backend:  ${GREEN}http://127.0.0.1:8000${NC}"
echo -e "   API Docs: ${GREEN}http://127.0.0.1:8000/docs${NC}"
echo ""
echo -e "${BLUE}👤 Demo Credentials:${NC}"
echo -e "   Admin:    ${YELLOW}admin@smartservice.ai / admin123${NC}"
echo -e "   Provider: ${YELLOW}provider@smartservice.ai / provider123${NC}"
echo -e "   User:     ${YELLOW}user@smartservice.ai / user123${NC}"
echo ""
echo -e "${BLUE}📋 Process Information:${NC}"
echo -e "   Backend PID:  $BACKEND_PID"
echo -e "   Frontend PID: $FRONTEND_PID"
echo ""
echo -e "${BLUE}📝 Logs:${NC}"
echo -e "   Backend:  /tmp/smartservice-backend.log"
echo -e "   Frontend: /tmp/smartservice-frontend.log"
echo ""
echo -e "${YELLOW}Press Ctrl+C to stop all servers${NC}"
echo ""

# Save PIDs to file for stop script
echo "$BACKEND_PID" > /tmp/smartservice-backend.pid
echo "$FRONTEND_PID" > /tmp/smartservice-frontend.pid

# Function to cleanup on exit
cleanup() {
    echo ""
    echo -e "${YELLOW}🛑 Shutting down servers...${NC}"
    kill $BACKEND_PID 2>/dev/null
    kill $FRONTEND_PID 2>/dev/null
    rm -f /tmp/smartservice-backend.pid
    rm -f /tmp/smartservice-frontend.pid
    echo -e "${GREEN}✓ All servers stopped${NC}"
    exit 0
}

# Trap Ctrl+C
trap cleanup INT TERM

# Keep script running and show live logs
echo -e "${BLUE}📊 Live Backend Logs:${NC}"
echo "-------------------------------------------"
tail -f /tmp/smartservice-backend.log
