#!/bin/bash
# Simple server to run the VC Training app

echo "Starting VC Training app..."
echo "Open http://localhost:3002 in your browser"
echo "Press Ctrl+C to stop"
echo ""

cd "$(dirname "$0")/.."
python3 -m http.server 3002
