#!/bin/bash

# SmartService AI - Stop Script
# This script stops both backend and frontend servers

echo "🛑 Stopping SmartService AI..."

# Color codes
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Function to kill process on port
kill_port() {
    if lsof -Pi :$1 -sTCP:LISTEN -t >/dev/null 2>&1 ; then
        echo -e "${YELLOW}Stopping service on port $1...${NC}"
        lsof -ti:$1 | xargs kill -9 2>/dev/null
        sleep 1
        echo -e "${GREEN}✓ Port $1 freed${NC}"
    else
        echo -e "Port $1 is not in use"
    fi
}

# Stop by PID files if they exist
if [ -f /tmp/smartservice-backend.pid ]; then
    BACKEND_PID=$(cat /tmp/smartservice-backend.pid)
    echo -e "${YELLOW}Stopping backend (PID: $BACKEND_PID)...${NC}"
    kill $BACKEND_PID 2>/dev/null
    rm -f /tmp/smartservice-backend.pid
    echo -e "${GREEN}✓ Backend stopped${NC}"
fi

if [ -f /tmp/smartservice-frontend.pid ]; then
    FRONTEND_PID=$(cat /tmp/smartservice-frontend.pid)
    echo -e "${YELLOW}Stopping frontend (PID: $FRONTEND_PID)...${NC}"
    kill $FRONTEND_PID 2>/dev/null
    rm -f /tmp/smartservice-frontend.pid
    echo -e "${GREEN}✓ Frontend stopped${NC}"
fi

# Also kill by port as backup
kill_port 8000
kill_port 5173

# Clean up log files
rm -f /tmp/smartservice-backend.log
rm -f /tmp/smartservice-frontend.log

echo ""
echo -e "${GREEN}✅ All services stopped successfully!${NC}"
