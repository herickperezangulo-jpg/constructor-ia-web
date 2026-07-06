@echo off
title Constructor IA — Servidor Local
color 0B

echo.
echo  ========================================
echo   CONSTRUCTOR IA — Plataforma Web
echo  ========================================
echo.

:: Verificar Node.js
node --version >nul 2>&1
if %errorlevel% neq 0 (
  echo  [ERROR] Node.js no esta instalado.
  echo  Descargalo en: https://nodejs.org
  echo  Instala la version LTS y vuelve a ejecutar este archivo.
  pause
  exit /b
)

echo  Node.js encontrado. Continuando...
echo.

:: Instalar dependencias si no existen
if not exist "node_modules" (
  echo  Instalando dependencias por primera vez...
  echo  Esto puede tardar 2-3 minutos. Solo sucede una vez.
  echo.
  npm install
  if %errorlevel% neq 0 (
    echo.
    echo  [ERROR] Fallo la instalacion. Revisa tu conexion a internet.
    pause
    exit /b
  )
  echo.
  echo  Dependencias instaladas correctamente.
)

echo.
echo  Iniciando el servidor...
echo  La pagina abrira automaticamente en tu navegador.
echo.
echo  URL: http://localhost:3000
echo  Roadmap: http://localhost:3000/roadmap
echo.
echo  Para detener el servidor: cierra esta ventana o presiona Ctrl+C
echo.

:: Abrir browser despues de 4 segundos
start /b cmd /c "timeout /t 4 /nobreak >nul && start http://localhost:3000"

:: Iniciar servidor
npm run dev
