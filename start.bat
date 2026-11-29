@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js is not installed. Install the LTS version from https://nodejs.org then run this file again.
  start https://nodejs.org
  pause
  exit /b 1
)
echo Node version:
node -v
if not exist node_modules (
  echo Installing packages, first time only...
  call npm.cmd install
  if errorlevel 1 ( echo npm install failed. Copy the red text above and send it to Claude. & pause & exit /b 1 )
)
echo Starting the site on http://localhost:5173 ...
call npm.cmd run dev -- --open
pause
