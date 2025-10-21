@echo off
echo ========================================
echo   Event Booking System - Quick Start
echo ========================================
echo.

echo Starting Backend Server...
start cmd /k "cd backend && npm install && npm start"

timeout /t 3 /nobreak >nul

echo Starting Frontend...
start cmd /k "cd frontend && npm install && npm start"

echo.
echo ========================================
echo Both servers are starting!
echo Backend: http://localhost:5000
echo Frontend: http://localhost:3000
echo ========================================
