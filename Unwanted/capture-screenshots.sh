#!/bin/bash

# SmartService AI - Screenshot Capture Helper
# This script helps you navigate to the right pages for screenshots

echo "📸 SmartService AI - Screenshot Capture Guide"
echo "=============================================="
echo ""
echo "Make sure your platform is running first!"
echo "If not started, run: ./start-all.sh"
echo ""
echo "Press Enter to continue..."
read

# Color codes
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m'

echo -e "${BLUE}Opening browser tabs for screenshots...${NC}"
echo ""

# Check if xdg-open exists (Linux)
if command -v xdg-open &> /dev/null; then
    BROWSER_CMD="xdg-open"
else
    echo "Please open these URLs manually in your browser:"
    BROWSER_CMD="echo"
fi

echo -e "${GREEN}SCREENSHOT 1: Homepage (Logged Out)${NC}"
echo "URL: http://localhost:5173"
echo "What to capture: Full page showing provider cards, search, navbar"
echo "Tips: Full screen (F11), scroll to show variety"
echo ""
$BROWSER_CMD "http://localhost:5173" 2>/dev/null &
sleep 3

echo -e "${GREEN}SCREENSHOT 2: Provider Profile (CleanPro Services)${NC}"
echo "URL: http://localhost:5173/provider/52"
echo "What to capture: Full profile with Verified badge, rating, portfolio"
echo "Tips: Capture overview tab, then scroll for portfolio/reviews"
echo ""
$BROWSER_CMD "http://localhost:5173/provider/52" 2>/dev/null &
sleep 3

echo -e "${GREEN}SCREENSHOT 3: Provider Dashboard${NC}"
echo "URL: http://localhost:5173/login"
echo "Credentials: provider@smartservice.ai / provider123"
echo "What to capture: Stats cards, pending bookings, tabs"
echo "Tips: Capture full dashboard view"
echo ""
$BROWSER_CMD "http://localhost:5173/login" 2>/dev/null &
sleep 3

echo -e "${GREEN}SCREENSHOT 4: Admin Dashboard${NC}"
echo "URL: http://localhost:5173/login"
echo "Credentials: admin@smartservice.ai / admin123"
echo "What to capture: Platform statistics, user management"
echo "Tips: Full dashboard overview"
echo ""

echo ""
echo -e "${YELLOW}========================${NC}"
echo -e "${YELLOW}HOW TO TAKE SCREENSHOTS${NC}"
echo -e "${YELLOW}========================${NC}"
echo ""
echo "Method 1: Print Screen Key"
echo "  - Press 'Print Screen' or 'PrtSc' key"
echo "  - Screenshot saved to ~/Pictures/Screenshots/"
echo ""
echo "Method 2: Gnome Screenshot (Interactive)"
echo "  - Press Shift+PrtSc for area selection"
echo "  - Or run: gnome-screenshot -i"
echo ""
echo "Method 3: Flameshot (Best for annotations)"
echo "  - Install: sudo apt install flameshot"
echo "  - Run: flameshot gui"
echo ""

echo -e "${BLUE}SPECIFIC SCREENSHOTS NEEDED:${NC}"
echo ""
echo "1. ✅ Homepage - logged out view"
echo "2. ✅ Provider Profile - CleanPro Services full profile"
echo "3. ✅ Live Activity Feed - bottom-right widget (expanded)"
echo "4. ✅ Smart Price Calculator - showing calculation result"
echo "5. ✅ Job Duration Estimator - showing time prediction"
echo "6. ✅ Provider Dashboard - stats and bookings view"
echo "7. ✅ Admin Dashboard - platform overview (optional)"
echo ""

echo -e "${GREEN}Tips for Great Screenshots:${NC}"
echo "  • Use full screen mode (F11) for clean capture"
echo "  • Make sure all text is readable"
echo "  • Capture when data is loaded (no loading spinners)"
echo "  • Use high resolution (your screen's native resolution)"
echo "  • Save as PNG (better quality than JPG)"
echo ""

echo "Save all screenshots to: ~/Pictures/SmartService_Screenshots/"
echo ""
echo "Press Enter when you've captured all screenshots..."
read

echo ""
echo -e "${GREEN}✅ Screenshot guide complete!${NC}"
echo ""
echo "Next steps:"
echo "1. Review your screenshots for quality"
echo "2. Rename them descriptively (homepage.png, provider-profile.png, etc.)"
echo "3. Use them in your pitch deck"
echo ""
echo "Happy creating! 📸"
