# Portfolio Setup & Run Script (PowerShell)

Write-Host ""
Write-Host "===================================" -ForegroundColor Cyan
Write-Host "   Portfolio Setup & Run" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""

# Check if Node.js is installed
Write-Host "Checking for Node.js..." -ForegroundColor Yellow
$nodeCheck = node --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host ""
    Write-Host "ERROR: Node.js is NOT installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please download and install from: https://nodejs.org/" -ForegroundColor White
    Write-Host ""
    Write-Host "Installation steps:" -ForegroundColor Yellow
    Write-Host "  1. Download the LTS version" -ForegroundColor Gray
    Write-Host "  2. Run the installer" -ForegroundColor Gray
    Write-Host "  3. Make sure 'Add to PATH' is checked" -ForegroundColor Gray
    Write-Host "  4. Restart your computer" -ForegroundColor Gray
    Write-Host "  5. Run this script again" -ForegroundColor Gray
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host "✓ Node.js found: $nodeCheck" -ForegroundColor Green

# Check if npm is installed
Write-Host "Checking for npm..." -ForegroundColor Yellow
$npmCheck = npm --version 2>$null
if ($LASTEXITCODE -ne 0) {
    Write-Host "ERROR: npm is NOT found!" -ForegroundColor Red
    exit 1
}

Write-Host "✓ npm found: $npmCheck" -ForegroundColor Green

# Check if dependencies are installed
Write-Host ""
if (-not (Test-Path "node_modules")) {
    Write-Host "Installing dependencies (this may take 1-2 minutes)..." -ForegroundColor Yellow
    Write-Host ""
    npm install
    if ($LASTEXITCODE -ne 0) {
        Write-Host ""
        Write-Host "ERROR: npm install failed!" -ForegroundColor Red
        Read-Host "Press Enter to exit"
        exit 1
    }
} else {
    Write-Host "✓ Dependencies already installed" -ForegroundColor Green
}

# Start dev server
Write-Host ""
Write-Host "===================================" -ForegroundColor Cyan
Write-Host "   Starting Development Server" -ForegroundColor Cyan
Write-Host "===================================" -ForegroundColor Cyan
Write-Host ""
Write-Host "Portfolio will open at: http://localhost:3000" -ForegroundColor Green
Write-Host ""
Write-Host "Press Ctrl+C to stop the server" -ForegroundColor Yellow
Write-Host ""

npm run dev

Read-Host "Press Enter to exit"
