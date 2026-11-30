@echo off
title 2nd Venture LLC - Push to Brand New GitHub Repo
color 0A
echo ========================================================
echo   2nd Venture LLC - Push to Brand New GitHub Repo
echo ========================================================
echo.
echo Step 1: Open https://github.com/new and create an EMPTY repo
echo         (Do NOT add README, .gitignore, or license)
echo.
set /p NEW_URL="Step 2: Paste your NEW GitHub repo URL here: "

if "%NEW_URL%"=="" (
    echo [ERROR] No URL provided. Aborted.
    pause
    exit /b 1
)

echo.
echo [1/3] Setting remote origin...
git remote remove origin 2>nul
git remote add origin %NEW_URL%
git branch -M main

echo.
echo [2/3] Pushing clean production code to main branch...
echo (If a browser window appears, click Authorize/Sign in)
echo.
git push -u origin main --force

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo   [SUCCESS] Your clean project is now live on GitHub!
    echo.
    echo   Next steps:
    echo   1. Go to https://vercel.com/new
    echo   2. Import this new repository and click Deploy!
    echo   3. Assign 2ndventurellc.com under Project Settings.
    echo ========================================================
) else (
    echo.
    echo [ERROR] Push failed. Please check repository permissions.
)
echo.
pause
