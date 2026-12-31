@echo off
cd /d "%~dp0"

if not exist "dist\index.html" (
  echo Building portfolio...
  call npm run build
)

echo Starting portfolio server...
start "" /min cmd /c "node server.mjs"
timeout /t 2 /nobreak >nul

set "URL=http://127.0.0.1:4173/"
set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
set "CHROME86=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
set "EDGE=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
set "EDGE64=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"

if exist "%CHROME%" (
  start "" "%CHROME%" "%URL%"
  exit /b
)
if exist "%CHROME86%" (
  start "" "%CHROME86%" "%URL%"
  exit /b
)
if exist "%EDGE%" (
  start "" "%EDGE%" "%URL%"
  exit /b
)
if exist "%EDGE64%" (
  start "" "%EDGE64%" "%URL%"
  exit /b
)

start "" "%URL%"
