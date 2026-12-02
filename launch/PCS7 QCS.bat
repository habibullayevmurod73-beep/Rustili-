@echo off
rem PCS 7 QCS - opens index.html as a full-screen app window (no tabs, no address bar).
rem Uses Microsoft Edge (built into Windows 10/11) or Google Chrome. Alt+F4 closes, F11 leaves full screen.
chcp 65001 >nul
setlocal
set "HERE=%~dp0"
set "PAGE=%HERE%index.html"
if not exist "%PAGE%" set "PAGE=%HERE%..\index.html"
set "URL=file:///%PAGE:\=/%"
set "PROFILE=%LOCALAPPDATA%\PCS7-QCS"
set "MODE=%~1"
if "%MODE%"=="" set "MODE=--start-fullscreen"
set "B="
if exist "%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe" set "B=%ProgramFiles(x86)%\Microsoft\Edge\Application\msedge.exe"
if not defined B if exist "%ProgramFiles%\Microsoft\Edge\Application\msedge.exe" set "B=%ProgramFiles%\Microsoft\Edge\Application\msedge.exe"
if not defined B if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "B=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined B if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "B=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined B if exist "%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe" set "B=%LOCALAPPDATA%\Google\Chrome\Application\chrome.exe"
if not defined B (
  start "" "%PAGE%"
  exit /b
)
start "" "%B%" --app="%URL%" %MODE% --user-data-dir="%PROFILE%" --no-first-run --no-default-browser-check --disable-features=Translate --window-size=1600,900
