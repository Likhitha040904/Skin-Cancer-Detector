@echo off
REM Skin Cancer Detector - Quick Start Script for Windows

echo.
echo ====================================
echo  Skin Cancer Detector - Quick Start
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.9+ from https://www.python.org
    pause
    exit /b 1
)

echo [1/3] Checking dependencies...
python -m pip list | findstr flask >nul 2>&1
if errorlevel 1 (
    echo [2/3] Installing dependencies from requirements/prod.txt...
    python -m pip install -r requirements/prod.txt
    if errorlevel 1 (
        echo ERROR: Failed to install dependencies
        pause
        exit /b 1
    )
) else (
    echo [2/3] Dependencies already installed
)

echo.
echo [3/3] Starting Flask server...
echo.
echo ====================================
echo  Server running at:
echo  http://localhost:5000
echo ====================================
echo.
echo Open this URL in your browser to use the application.
echo Press Ctrl+C to stop the server.
echo.

python app.py
