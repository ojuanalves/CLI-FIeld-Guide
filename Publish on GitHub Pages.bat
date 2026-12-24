@echo off
setlocal EnableExtensions
title CLI Assistant - publicar no GitHub

rem  Um clique: envia esta pasta inteira para o GitHub e espera o site atualizar.
rem  O repositorio fica igual a pasta: o que foi apagado aqui tambem sai de la.
rem  Se mudar o nome do projeto no GitHub, troque as duas linhas abaixo.
set "REPO=https://github.com/ojuanalves/CLI-FIeld-Guide.git"
set "SITE=https://ojuanalves.github.io/CLI-FIeld-Guide/"
set "SRC=%~dp0"
set "WORK=%LOCALAPPDATA%\CLI-Assistant-publicar"

echo.
echo   CLI Assistant: publicar no GitHub
echo.

rem  1. a pasta esta completa?
if not exist "%SRC%index.html" (
  echo   Nao achei o index.html nesta pasta. Deixe este arquivo ao lado dele.
  goto fail
)
findstr /c:"<title>CLI Assistant</title>" "%SRC%index.html" >nul
if errorlevel 1 (
  echo   Este index.html nao parece ser o do CLI Assistant. Nada foi enviado.
  goto fail
)
findstr /c:"</html>" "%SRC%index.html" >nul
if errorlevel 1 goto partial
set "MISS="
if not exist "%SRC%files.txt" set "MISS=files.txt"
if not defined MISS for /f "usebackq delims=" %%a in ("%SRC%files.txt") do if not exist "%SRC%%%a" set "MISS=%%a"
if defined MISS goto partial

rem  2. o Git esta instalado?
set "PATH=%PATH%;%ProgramFiles%\Git\cmd;%LOCALAPPDATA%\Programs\Git\cmd"
where git >nul 2>&1
if not errorlevel 1 goto havegit
echo   Falta o Git neste computador. Ele e gratuito e so precisa ser instalado uma vez.
choice /c SN /m "  Instalar agora"
if errorlevel 2 goto fail
winget install --id Git.Git -e --source winget
where git >nul 2>&1
if not errorlevel 1 goto havegit
echo   O Git nao ficou disponivel. Instale por https://git-scm.com/download/win e tente de novo.
goto fail

rem  3. o historico do projeto fica fora do Dropbox. Nada e escrito na sua pasta
:havegit
if exist "%WORK%\.git\HEAD" goto update
echo   Primeira vez: baixando o projeto...
git clone --quiet --no-checkout "%REPO%" "%WORK%"
if errorlevel 1 goto neterr

:update
set "GIT_DIR=%WORK%\.git"
echo   Verificando o que ja esta publicado...
git remote set-url origin "%REPO%"
git fetch --quiet origin main
if errorlevel 1 goto neterr
git update-ref HEAD FETCH_HEAD
if errorlevel 1 goto neterr
git read-tree FETCH_HEAD
if errorlevel 1 goto fail

rem  4. a pasta inteira, menos os arquivos do Windows e do Dropbox
set "GIT_WORK_TREE=%~dp0."
if not exist "%GIT_DIR%\info" mkdir "%GIT_DIR%\info"
set "EXC=%GIT_DIR%\info\exclude"
>"%EXC%" echo desktop.ini
>>"%EXC%" echo Thumbs.db
>>"%EXC%" echo .dropbox*
>>"%EXC%" echo *.tmp
>>"%EXC%" echo *.lnk
>>"%EXC%" echo ~$*
>>"%EXC%" echo *conflicted copy*
>>"%EXC%" echo *em conflito*
git -c core.autocrlf=false -c core.safecrlf=false add -A
if errorlevel 1 (
  echo   Nao consegui ler a pasta. Feche o programa que esta usando os arquivos.
  goto fail
)
git diff --cached --quiet
if not errorlevel 1 (
  echo   O GitHub ja tem esta versao. Nada para enviar.
  goto bye
)
echo.
echo   O que mudou  (A novo, M alterado, D apagado, R movido):
git --no-pager diff --cached --name-status
echo.

rem  5. envia
echo   Enviando... Se for a primeira vez, o navegador abre para voce entrar no GitHub.
git -c user.name="ojuanalves" -c user.email="ojuanalves@users.noreply.github.com" commit --quiet -m "Update CLI Assistant"
if errorlevel 1 goto fail
git push --quiet origin HEAD:main
if errorlevel 1 goto pusherr
echo   Enviado.

rem  6. espera o GitHub publicar: baixa do site um dos arquivos alterados e compara
set "CHK="
git diff --name-only --diff-filter=AM HEAD~1 HEAD -- css js icons commands index.html >"%TEMP%\cli-assistant-list"
for /f "usebackq delims=" %%a in ("%TEMP%\cli-assistant-list") do set "CHK=%%a"
if not defined CHK goto live
where curl >nul 2>&1
if errorlevel 1 goto soon
echo   Esperando o site atualizar. Costuma levar de 1 a 2 minutos...
set "FILE=%CHK:/=\%"
set /a N=0
:wait
set /a N+=1
if %N% gtr 24 goto soon
timeout /t 10 /nobreak >nul
curl -s -f -o "%TEMP%\cli-assistant-check" "%SITE%%CHK%?t=%RANDOM%%RANDOM%"
if errorlevel 1 goto wait
fc /b "%TEMP%\cli-assistant-check" "%SRC%%FILE%" >nul
if errorlevel 1 goto wait
del "%TEMP%\cli-assistant-check" >nul 2>&1

:live
echo.
echo   Pronto, publicado: %SITE%
echo   Se ainda vir a versao antiga, atualize a pagina com Ctrl+F5.
goto bye

:soon
echo.
echo   Enviado, mas ainda nao vi a versao nova no ar. Confira em alguns minutos:
echo   %SITE%

:bye
echo.
echo   Esta janela fecha sozinha.
timeout /t 12 >nul
exit /b 0

:partial
echo   A pasta parece incompleta. O Dropbox pode estar sincronizando.
if defined MISS echo   Falta: %MISS%
echo   Espere um pouco e tente de novo. Nada foi enviado.
goto fail

:neterr
echo.
echo   Nao consegui falar com o GitHub. Confira a internet e tente de novo.
goto fail

:pusherr
echo.
echo   O GitHub recusou o envio. Confira se entrou com a conta ojuanalves.
echo   Sua pasta continua intacta.

:fail
echo.
pause
exit /b 1
