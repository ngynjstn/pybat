@echo off
REM ============================================================
REM  PyBat launcher — double-click this file to run the site.
REM  Serves the current folder over http and opens your browser.
REM  Close this window to stop the server.
REM ============================================================
cd /d "%~dp0"
set PORT=8000

echo.
echo   PyBat is starting at  http://localhost:%PORT%/
echo   Leave this window open while you practice.
echo   Close it (or press Ctrl+C) to stop the server.
echo.

REM open the browser a moment after the server starts
start "" "http://localhost:%PORT%/index.html"

REM prefer "python", fall back to the "py" launcher
python -m http.server %PORT% 2>nul || py -m http.server %PORT%
