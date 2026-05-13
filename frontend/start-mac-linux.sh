#!/bin/bash

echo "========================================"
echo "  Web of Education - Starting App"
echo "========================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed!"
    echo "Please download and install Node.js from https://nodejs.org"
    echo "Choose the LTS version."
    exit 1
fi

echo "Node.js found: $(node --version)"

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo ""
    echo "Installing dependencies... (this may take 2-3 minutes)"
    npm install
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install dependencies"
        exit 1
    fi
fi

echo ""
echo "Starting the app..."
echo "Once started, open your browser and go to: http://localhost:5173"
echo "Press Ctrl+C to stop the app."
echo ""
npm run dev
