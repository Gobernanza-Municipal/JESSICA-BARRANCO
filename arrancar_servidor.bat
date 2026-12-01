@echo off
setlocal
title Portal Jessica Vargas Gomez - Barranco
cd /d "%~dp0"
echo ======================================================================
echo   PORTAL WEB JESSICA VARGAS GOMEZ - BARRANCO (Topologia A Workspaces)
echo   Barranco, el legado que se vive en sus calles.
echo ======================================================================
echo.
where node >nul 2>nul
if errorlevel 1 goto :NO_NODE
if not exist "node_modules" goto :DO_INSTALL
if not exist "node_modules\@jessica-barranco\shared\src\index.js" (
  if exist "node_modules\@jessica-barranco\shared" rmdir /s /q "node_modules\@jessica-barranco\shared" 2>nul
  if not exist "node_modules\@jessica-barranco" mkdir "node_modules\@jessica-barranco" 2>nul
  mklink /J "node_modules\@jessica-barranco\shared" "packages\shared" >nul 2>nul
)
goto :START_DEV
:DO_INSTALL
echo [INFO] Instalando dependencias por primera vez...
call npm install
if errorlevel 1 goto :ERR_INSTALL
:START_DEV
echo [OK] Iniciando Backend (http://localhost:4000) y Frontend (http://localhost:5173)...
echo [TIP] Presiona Ctrl + C para detener los servidores.
echo.
call npm run dev
echo.
echo [INFO] Los servidores se han detenido (codigo: %errorlevel%).
pause
goto :EOF
:NO_NODE
echo [ERROR] Node.js no esta instalado o no esta en el PATH.
pause
goto :EOF
:ERR_INSTALL
echo [ERROR] Fallo npm install. Revisa tu conexion a internet.
pause
goto :EOF
