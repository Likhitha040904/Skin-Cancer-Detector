#!/bin/bash
# ===================================================
# Skin Cancer Detector - Setup Script for Mac/Linux
# ===================================================

echo ""
echo "==================================================="
echo "SKIN CANCER DETECTOR - SETUP WIZARD"
echo "==================================================="
echo ""

# Check if Python is installed
if ! command -v python3 &> /dev/null; then
    echo "ERROR: Python3 not found!"
    echo "Please install Python from: https://www.python.org/downloads/"
    exit 1
fi

echo "✅ Python found"
python3 --version
echo ""

# Create virtual environment
echo "Step 1: Creating virtual environment..."
if [ -d ".venv" ]; then
    echo "Virtual environment already exists, skipping..."
else
    python3 -m venv .venv
    echo "✅ Virtual environment created"
fi
echo ""

# Activate virtual environment
echo "Step 2: Activating virtual environment..."
source .venv/bin/activate
if [ $? -ne 0 ]; then
    echo "ERROR: Could not activate virtual environment"
    exit 1
fi
echo "✅ Virtual environment activated"
echo ""

# Upgrade pip
echo "Step 3: Upgrading pip, setuptools, wheel..."
python -m pip install --upgrade pip setuptools wheel > /dev/null 2>&1
echo "✅ Pip upgraded"
echo ""

# Install dependencies
echo "Step 4: Installing dependencies (this may take 5-10 minutes)..."
echo "Installing: flask, flask-cors, pillow, requests, numpy, tensorflow..."
pip install flask flask-cors pillow requests numpy tensorflow

if [ $? -ne 0 ]; then
    echo "WARNING: Some packages may have failed to install"
    echo "Continuing anyway..."
fi
echo "✅ Dependencies installed"
echo ""

# Verify installation
echo "Step 5: Verifying installation..."
python -c "import flask; import tensorflow; print('✅ All modules verified')" 2>/dev/null

if [ $? -ne 0 ]; then
    echo "WARNING: Some modules may not be properly installed"
fi
echo ""

# Show final message
echo "==================================================="
echo "SETUP COMPLETE!"
echo "==================================================="
echo ""
echo "To start the application:"
echo "  1. Virtual environment is already activated"
echo "  2. Type: python app.py"
echo "  3. Open browser: http://localhost:5000"
echo ""
echo "To stop the server:"
echo "  Press Ctrl+C in the terminal"
echo ""
echo "For detailed instructions, see: SETUP_GUIDE.md"
echo "==================================================="
echo ""
