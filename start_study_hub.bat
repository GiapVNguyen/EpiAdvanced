@echo off
title Advanced Epidemiology Study Hub (Weeks 6-12)
cd /d "%~dp0"
echo Starting Advanced Epidemiology Study Hub on http://localhost:8080 ...
start "" http://localhost:8080
node server.mjs
pause
