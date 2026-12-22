@echo off
title Sujal Portfolio
cd /d "C:\sem 4 BE\Portfolio"

echo ======================================
echo     Starting Portfolio...
echo ======================================
echo.

start "" http://127.0.0.1:5000

python app.py

pause