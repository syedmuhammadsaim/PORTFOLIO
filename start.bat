@echo off
cd /d "%~dp0"
if not exist "dist\index.html" (
  echo Building portfolio...
  call npm run build
)
start "" "dist\index.html"
