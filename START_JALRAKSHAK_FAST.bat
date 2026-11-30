@echo off
setlocal EnableExtensions
cd /d "%~dp0"
title JalRakshak AI 4.1 - Quick Start

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed.
  echo Install the Node.js LTS version from https://nodejs.org/ and restart this file.
  pause
  exit /b 1
)
where npm >nul 2>nul
if errorlevel 1 (
  echo [ERROR] npm was not found. Reinstall Node.js LTS.
  pause
  exit /b 1
)
if not exist "package.json" (
  echo [ERROR] package.json not found.
  echo Extract the complete ZIP and run this file from the project root folder.
  pause
  exit /b 1
)

REM Verify several core packages, not just Vite, before skipping installation.
set "NEED_INSTALL=0"
if not exist "node_modules\vite\bin\vite.js" set "NEED_INSTALL=1"
if not exist "node_modules\react\package.json" set "NEED_INSTALL=1"
if not exist "node_modules\react-dom\package.json" set "NEED_INSTALL=1"
if not exist "node_modules\maplibre-gl\package.json" set "NEED_INSTALL=1"
if not exist "node_modules\three\package.json" set "NEED_INSTALL=1"

if "%NEED_INSTALL%"=="1" (
  echo.
  echo [SETUP] Installing or repairing JalRakshak AI dependencies...
  echo This is normally needed only once on each PC.
  if exist "package-lock.json" (
    call npm ci --prefer-offline --no-audit --no-fund --progress=false
  ) else (
    call npm install --prefer-offline --no-audit --no-fund --progress=false
  )
  if errorlevel 1 (
    echo.
    echo [ERROR] Dependency installation did not complete.
    echo Check your internet connection, then run this file again.
    pause
    exit /b 1
  )
) else (
  echo [READY] Core dependencies are already installed. Skipping installation.
)

echo.
echo [START] Launching JalRakshak AI 4.1...
echo Keep this window open while using the application.
echo Browser address: http://localhost:5173
echo Press Ctrl+C in this window to stop JalRakshak AI.
echo.
call npm run dev
pause
