@echo off
echo Stopping CarFlip AI (server + client)...
taskkill /F /IM node.exe >nul 2>&1
echo Done.
pause