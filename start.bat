@echo off
cd /d "%~dp0"

if not exist "dist\index.html" (
  echo Building portfolio...
  call npm run build
)

echo Starting portfolio server...
start "" /min cmd /c "node server.mjs"

if not exist "backend\main.py" goto backenddone
echo Starting AI assistant...
start "" /min "%~dp0backend\start-backend.bat"
set /a tries=0
:waitbackend
curl -s -m 1 http://127.0.0.1:8000/api/health >nul 2>&1
if not errorlevel 1 goto backenddone
set /a tries+=1
if %tries% geq 15 goto backenddone
timeout /t 1 /nobreak >nul
goto waitbackend
:backenddone

timeout /t 1 /nobreak >nul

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
