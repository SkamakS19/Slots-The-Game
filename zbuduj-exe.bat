@echo off
cd /d "%~dp0"
call npm install
call npm run build
echo.
echo Gotowe! Plik .exe jest w folderze "dist".
pause
