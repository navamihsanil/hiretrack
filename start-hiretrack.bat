@echo off
title HireTrack
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed.
  echo Download the LTS version from https://nodejs.org, install it, then double-click this file again.
  pause
  exit /b
)
if not exist node_modules (
  echo Installing packages for the first time. This takes 1 to 2 minutes...
  call npm install
)
echo.
echo Starting HireTrack. Your browser will open http://localhost:3000 in a few seconds.
echo Keep this window open while you use the app. Close it to stop the app.
echo.
start "" cmd /c "timeout /t 10 >nul & start http://localhost:3000"
call npm run dev
pause
