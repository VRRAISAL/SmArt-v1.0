@echo off
title SmArt v1.0
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 goto simple
node server.mjs %*
if errorlevel 1 (
  echo.
  echo   SmArt could not start. The reason is written above.
  echo.
  pause
)
exit /b

:simple
echo.
echo   Node.js was not found, so SmArt opens in simple mode.
echo   Everything for designing works. To also save straight into any folder,
echo   use more photo sources and connect AI, install Node.js 20 or newer
echo   from https://nodejs.org and start SmArt again.
echo.
start "" "%~dp0app\index.html"
timeout /t 12 >nul
exit /b
