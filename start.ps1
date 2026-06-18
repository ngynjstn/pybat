# PyBat launcher (PowerShell). Right-click > Run with PowerShell, or run: .\start.ps1
# Serves this folder over http and opens your browser. Press Ctrl+C to stop.
Set-Location $PSScriptRoot
$port = 8000
Write-Host ""
Write-Host "  PyBat is starting at  http://localhost:$port/" -ForegroundColor Magenta
Write-Host "  Leave this window open while you practice. Ctrl+C to stop." -ForegroundColor DarkGray
Write-Host ""
Start-Process "http://localhost:$port/index.html"
python -m http.server $port
