@echo off
REM ===================================================
REM Skin Cancer Detector - Automated Setup Script
REM For Windows
REM ===================================================

echo.
echo ===================================================
echo SKIN CANCER DETECTOR - SETUP WIZARD
echo ===================================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python not found!
    echo Please install Python from: https://www.python.org/downloads/
    echo IMPORTANT: Check "Add Python to PATH" during installation
    pause
    exit /b 1
)

echo ✅ Python found
python --version
echo.

REM Create virtual environment
echo Step 1: Creating virtual environment...
if exist ".venv" (
    echo Virtual environment already exists, skipping...
) else (
    python -m venv .venv
    echo ✅ Virtual environment created
)
echo.

REM Activate virtual environment
echo Step 2: Activating virtual environment...
call .venv\Scripts\activate.bat
if errorlevel 1 (
    echo ERROR: Could not activate virtual environment
    pause
    exit /b 1
)
echo ✅ Virtual environment activated
echo.

REM Upgrade pip
echo Step 3: Upgrading pip, setuptools, wheel...
python -m pip install --upgrade pip setuptools wheel >nul 2>&1
echo ✅ Pip upgraded
echo.

REM Install dependencies
echo Step 4: Installing dependencies (this may take 5-10 minutes)...
echo Installing: flask, flask-cors, pillow, requests, numpy, tensorflow...
pip install flask flask-cors pillow requests numpy tensorflow
if errorlevel 1 (
    echo WARNING: Some packages may have failed to install
    echo Continuing anyway...
)
echo ✅ Dependencies installed
echo.

REM Verify installation
echo Step 5: Verifying installation...
python -c "import flask; import tensorflow; print('✅ All modules verified')" 2>nul
if errorlevel 1 (
    echo WARNING: Some modules may not be properly installed
)
echo.

REM Show final message
echo ===================================================
echo SETUP COMPLETE!
echo ===================================================
echo.
echo To start the application:
echo   1. Virtual environment is already activated
echo   2. Type: python app.py
echo   3. Open browser: http://localhost:5000
echo.
echo To stop the server:
echo   Press Ctrl+C in the terminal
echo.
echo For detailed instructions, see: SETUP_GUIDE.md
echo ===================================================
echo.
pause
