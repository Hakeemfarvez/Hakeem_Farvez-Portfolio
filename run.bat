@echo off
echo.
echo ===================================
echo   Portfolio Setup & Run Script
echo ===================================
echo.

REM Check if Node.js is installed
echo Checking for Node.js installation...
node --version >nul 2>&1
if errorlevel 1 (
    echo.
    echo ERROR: Node.js is not installed or not in PATH!
    echo.
    echo Please download and install Node.js from:
    echo https://nodejs.org/
    echo.
    echo Make sure to:
    echo 1. Download the LTS version
    echo 2. Check "Add to PATH" during installation
    echo 3. Restart your computer or terminal after installation
    echo.
    pause
    exit /b 1
)

echo ✓ Node.js found: 
node --version

REM Check if npm is installed
echo.
echo Checking for npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: npm is not installed!
    pause
    exit /b 1
)

echo ✓ npm found:
npm --version

REM Check if node_modules exists
echo.
if not exist "node_modules" (
    echo Installing dependencies (this may take a few minutes)...
    call npm install
    if errorlevel 1 (
        echo.
        echo ERROR: npm install failed!
        echo Please check your internet connection and try again.
        pause
        exit /b 1
    )
) else (
    echo ✓ Dependencies already installed
)

REM Start dev server
echo.
echo ===================================
echo   Starting Development Server
echo ===================================
echo.
echo Portfolio will open at: http://localhost:3000
echo.
echo Press Ctrl+C to stop the server
echo.

call npm run dev

pause
