@echo off
cd /d "%~dp0"
echo === Starting CarFlip AI server on http://localhost:8080 ===
start "CarFlipAI-Server" cmd /k "npm --prefix server run dev"
echo === Starting client on http://127.0.0.1:5500 ===
start "CarFlipAI-Client" cmd /k "npx --yes serve -l 5500 client"
timeout /t 2 >nul
start "" "http://127.0.0.1:5500/client/index.html"