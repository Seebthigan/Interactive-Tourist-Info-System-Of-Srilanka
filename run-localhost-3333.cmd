@echo off
title Sri Lankan Travel Explorer - localhost 3333
cd /d "%~dp0"
echo Sri Lankan Travel Explorer - SEEBTHIGAN
echo Running at http://127.0.0.1:3333/
echo Keep this window open. Close it only when you want to stop the project.
echo.
:restart
node server.js 3333
echo.
echo Server stopped or crashed. Restarting in 2 seconds...
timeout /t 2 /nobreak >nul
goto restart
