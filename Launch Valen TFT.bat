@echo off
title Valen TFT All-in-One Launcher
cd /d "%~dp0"
echo ===================================================
echo   VALEN TFT COMPANION - 1-CLICK LAUNCHER
echo ===================================================

powershell -NoProfile -Command "$c = New-Object System.Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1', 5173); $c.Close(); exit 0 } catch { exit 1 }"
if errorlevel 1 (
  echo [1/2] Menyalakan server lokal Valen TFT di background...
  start "" /min cmd /c "npm run dev"
  powershell -NoProfile -Command "for ($i = 0; $i -lt 30; $i++) { $c = New-Object System.Net.Sockets.TcpClient; try { $c.Connect('127.0.0.1', 5173); $c.Close(); exit 0 } catch { Start-Sleep -Milliseconds 500 } }; exit 1"
) else (
  echo [1/2] Server lokal Valen TFT sudah aktif di port 5173.
)

echo [2/2] Mengaktifkan hotkey Ctrl+Z untuk TFT Overlay...
echo       Buka TFT, lalu tekan Ctrl+Z untuk toggle Valen TFT Mini.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0overlay-hotkey.ps1"
pause
