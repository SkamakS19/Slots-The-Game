@echo off
rem Odpala gre w osobnym oknie (bez paska przegladarki). NIE wymaga Node.js.
rem Dziala na Windows 10/11 (uzywa Microsoft Edge, ktory juz masz w systemie).
setlocal
set "P=%~dp0index.html"
set "P=%P:\=/%"
set "P=%P: =%20%"
set "DATA=%APPDATA%\SlotsTheGame"
start "" msedge --app="file:///%P%" --user-data-dir="%DATA%" --start-maximized --autoplay-policy=no-user-gesture-required 2>nul
if %errorlevel%==0 goto :eof
start "" chrome --app="file:///%P%" --user-data-dir="%DATA%" --start-maximized --autoplay-policy=no-user-gesture-required
