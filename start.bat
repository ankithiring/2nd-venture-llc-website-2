@echo off
title 2nd Venture LLC - Modern Dynamic Web Application
color 0B
echo =======================================================================
echo          2nd Venture LLC - Where Talent Meets Vision
echo                 Starting Development Server
echo =======================================================================
echo.
cd /d "%~dp0"
if not exist node_modules (
    echo [Setup] Installing dependencies for the first time...
    call npm install
)
echo [1/2] Opening application in your default web browser...
start http://localhost:3000
echo.
echo [2/2] Launching Vite development server (Press Ctrl+C to stop)...
echo.
npm run dev
pause
