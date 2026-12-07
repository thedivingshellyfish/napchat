@echo off
rem napchat on this Windows computer: double-click this file.
rem Windows may ask once whether Python may use the network:
rem allow it for private networks, so tablets can open napchat.
cd /d "%~dp0"
where py >nul 2>nul
if %errorlevel%==0 (
  py -3 tools\serve.py --open
  goto end
)
where python >nul 2>nul
if %errorlevel%==0 (
  python tools\serve.py --open
  goto end
)
echo Python 3 is missing. Install it from https://www.python.org/downloads/
echo and tick "Add python.exe to PATH".
:end
pause
