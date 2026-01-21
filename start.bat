@echo off
REM ============================================================================
REM HABIT QUEST - STARTUP SCRIPT
REM ============================================================================
REM 
REM This script starts the Habit Quest application on Windows.
REM It installs dependencies if needed and launches the development server.
REM
REM Usage: Double-click start.bat or run it from command prompt.
REM ============================================================================

echo.
echo ============================================
echo    🎮 HABIT QUEST - Gamified Habit Tracker
echo ============================================
echo.

REM Check if Node.js is installed
where node >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ Node.js is not installed!
    echo.
    echo Please install Node.js from: https://nodejs.org/
    echo Recommended version: 18.x or higher
    echo.
    pause
    exit /b 1
)

REM Display Node.js version
echo ✅ Node.js version:
node --version
echo.

REM Check if npm is installed
where npm >nul 2>nul
if %ERRORLEVEL% neq 0 (
    echo ❌ npm is not installed!
    echo Please reinstall Node.js from: https://nodejs.org/
    pause
    exit /b 1
)

REM Display npm version
echo ✅ npm version:
npm --version
echo.

REM Check if node_modules exists
if not exist "node_modules" (
    echo 📦 Installing dependencies...
    echo This may take a few minutes on first run.
    echo.
    npm install
    if %ERRORLEVEL% neq 0 (
        echo.
        echo ❌ Failed to install dependencies!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
    echo.
    echo ✅ Dependencies installed successfully!
    echo.
) else (
    echo ✅ Dependencies already installed.
    echo.
)

REM Start the development server
echo 🚀 Starting Habit Quest...
echo.
echo The application will open in your default browser automatically.
echo If it doesn't, navigate to: http://localhost:3001
echo.
echo Press Ctrl+C to stop the server.
echo.
echo ============================================
echo.

REM Start the React development server
REM The BROWSER=1 ensures it opens in the default browser
REM PORT=3001 sets the development server port
set BROWSER=1
set PORT=3001
npm start

REM If the server stops
echo.
echo Habit Quest has stopped.
pause
