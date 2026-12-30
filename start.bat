@echo off
title Hexboard - TFT Tactical Companion
cd /d "%~dp0"
echo Menjalankan Hexboard TFT Companion di http://127.0.0.1:5173 ...
start "" http://127.0.0.1:5173
npm run dev
