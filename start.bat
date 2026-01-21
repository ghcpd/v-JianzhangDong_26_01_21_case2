@echo off
REM ========================================
REM Habit Tracker - Startup Script
REM ========================================
REM This script will:
REM 1. Install dependencies (if needed)
REM 2. Start the development server
REM 3. Automatically open the browser
REM ========================================

echo.
echo ========================================
echo   Starting Habit Tracker Application
echo ========================================
echo.

REM Check if node_modules exists
if not exist "node_modules\" (
    echo [1/2] Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: Failed to install dependencies.
        echo Please make sure Node.js and npm are installed.
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Dependencies installed successfully!
    echo.
) else (
    echo [1/2] Dependencies already installed.
    echo.
)

echo [2/2] Starting development server...
echo.
echo The app will open in your default browser automatically.
echo Press Ctrl+C to stop the server when you're done.
echo.

REM Start the React development server
REM The BROWSER=default ensures it opens in default browser
set BROWSER=default
call npm start

pause
