@echo off
title Hexboard Mini Companion Window
cd /d "%~dp0"
echo Membuka Hexboard dalam jendela mini (App Mode)...
where msedge >nul 2>&1
if %errorlevel%==0 (
  start "" msedge --app=http://127.0.0.1:5173/?mini=1 --window-size=460,820
) else (
  start "" chrome --app=http://127.0.0.1:5173/?mini=1 --window-size=460,820
)
