@echo off
echo ========================================================
echo   2nd Venture LLC - Push Clean Code to Manager GitHub
echo ========================================================
echo.
echo Current Target GitHub Repo:
echo https://github.com/ankithiring/2nd-venture-llc-website1.git
echo.
set /p USER_CHOICE="Press [Enter] to use this repo, or paste a different URL: "

if not "%USER_CHOICE%"=="" (
    echo Setting remote to: %USER_CHOICE%
    git remote remove origin 2>nul
    git remote add origin %USER_CHOICE%
)

git branch -M main

echo.
echo ========================================================
echo   Pushing clean production files to GitHub (main branch)...
echo   (If GitHub browser sign-in appears, approve it)
echo ========================================================
echo.
git push -u origin main --force

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo   [SUCCESS] Code successfully pushed to GitHub!
    echo   Vercel will now automatically trigger a clean build.
    echo ========================================================
) else (
    echo.
    echo ========================================================
    echo   [ERROR] Push failed. 
    echo   Please verify:
    echo   1. You have write/push access to this GitHub repository.
    echo   2. You are logged into the correct GitHub account in browser.
    echo ========================================================
)
echo.
pause
