@echo off
echo ========================================================
echo   2nd Venture LLC - Push Clean Project to GitHub
echo ========================================================
echo.
set /p REPO_URL="Enter your GitHub Repository URL (e.g., https://github.com/username/repo-name.git): "
if "%REPO_URL%"=="" (
    echo [ERROR] No repository URL entered. Aborting.
    pause
    exit /b 1
)

echo.
echo Setting remote origin to: %REPO_URL%
git remote remove origin 2>nul
git remote add origin %REPO_URL%
git branch -M main

echo.
echo Pushing clean production code to GitHub...
git push -u origin main --force

if %ERRORLEVEL% EQU 0 (
    echo.
    echo ========================================================
    echo   SUCCESS! Clean project pushed to GitHub.
    echo   Vercel will now automatically build and deploy!
    echo ========================================================
) else (
    echo.
    echo [ERROR] Push failed. Please check your GitHub permissions or URL.
)
echo.
pause
