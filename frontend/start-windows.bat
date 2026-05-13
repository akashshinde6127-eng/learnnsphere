@echo off
:: Change to the folder where this .bat file lives
:: This is critical when double-clicking - ensures npm runs in the right place
cd /d "%~dp0"

echo ========================================
echo   Web of Education - Starting App
echo ========================================
echo.
echo Current folder: %cd%
echo.

:: Check if Node.js is installed
node --version >nul 2>&1
IF %ERRORLEVEL% NEQ 0 (
    echo *** ERROR: Node.js is not installed! ***
    echo.
    echo Please do this:
    echo 1. Open your browser and go to https://nodejs.org
    echo 2. Click the big green LTS button to download
    echo 3. Install it (just click Next, Next, Finish)
    echo 4. RESTART your computer
    echo 5. Then double-click this file again
    echo.
    pause
    exit /b 1
)

echo Node.js is installed:
node --version
echo.

:: Install dependencies if node_modules doesn't exist
IF NOT EXIST "node_modules" (
    echo Installing packages for the first time...
    echo This will take 2-3 minutes. Please wait...
    echo.
    npm install
    IF %ERRORLEVEL% NEQ 0 (
        echo.
        echo *** ERROR: npm install failed! ***
        echo Try running this file as Administrator:
        echo Right-click the .bat file - Run as administrator
        echo.
        pause
        exit /b 1
    )
    echo.
    echo Packages installed successfully!
    echo.
)

echo Starting the app...
echo.
echo ============================================================
echo   Open your browser and go to:  http://localhost:5173
echo ============================================================
echo.
echo (Press Ctrl+C in this window to stop the app)
echo.
npm run dev

echo.
echo The app has stopped.
pause
