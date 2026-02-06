#!/bin/bash

# Skin Cancer Detector - Quick Start Script for Linux/Mac

echo ""
echo "===================================="
echo "  Skin Cancer Detector - Quick Start"
echo "===================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null
then
    echo "ERROR: Python 3 is not installed"
    echo "Please install Python 3.9+ from https://www.python.org"
    exit 1
fi

echo "[1/3] Checking dependencies..."
python3 -m pip list | grep flask > /dev/null 2>&1
if [ $? -ne 0 ]; then
    echo "[2/3] Installing dependencies from requirements/prod.txt..."
    python3 -m pip install -r requirements/prod.txt
    if [ $? -ne 0 ]; then
        echo "ERROR: Failed to install dependencies"
        exit 1
    fi
else
    echo "[2/3] Dependencies already installed"
fi

echo ""
echo "[3/3] Starting Flask server..."
echo ""
echo "===================================="
echo "  Server running at:"
echo "  http://localhost:5000"
echo "===================================="
echo ""
echo "Open this URL in your browser to use the application."
echo "Press Ctrl+C to stop the server."
echo ""

python3 app.py
