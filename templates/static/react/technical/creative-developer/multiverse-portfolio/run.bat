@echo off
setlocal
cd /d "%~dp0"
title Master Multiverse Portfolio

where npm >nul 2>nul
if errorlevel 1 (
    echo Error: Node.js and npm are required. Install them from https://nodejs.org/
    pause
    exit /b 1
)

if not exist "node_modules" (
    echo Installing dependencies...
    call npm install
    if errorlevel 1 (
        echo Error: npm install failed.
        pause
        exit /b 1
    )
)

echo Starting Master Multiverse Portfolio...
call npm run dev -- --open
if errorlevel 1 (
    echo Error: Failed to start dev server.
    pause
    exit /b 1
)
