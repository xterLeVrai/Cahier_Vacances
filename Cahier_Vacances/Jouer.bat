@echo off
title Cap sur la Rentree ! - Serveur de jeu
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
    python "%~dp0server.py"
    goto :eof
)

where py >nul 2>nul
if %errorlevel%==0 (
    py "%~dp0server.py"
    goto :eof
)

echo [ERREUR] Python n'est pas installe sur cet ordinateur.
pause
