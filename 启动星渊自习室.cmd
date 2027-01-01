@echo off
chcp 65001 >nul
title Xingyuan Study Launcher
cd /d "%~dp0"
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0start-study.ps1"
if errorlevel 1 (
  echo.
  echo Launcher failed. Please read the message above.
  pause
  exit /b 1
)
ping -n 3 127.0.0.1 >nul
