@echo off
echo ========================================
echo Starting Weather Dashboard Application
echo ========================================
echo.

echo Starting Backend API...
start "Weather API" cmd /k "cd WeatherApp.Api && dotnet run"

timeout /t 5 /nobreak > nul

echo Starting Frontend...
start "Weather UI" cmd /k "cd weather-app-ui && npm run dev"

echo.
echo ========================================
echo Both applications are starting...
echo.
echo Backend API: http://localhost:5000
echo Frontend UI: http://localhost:5173
echo ========================================
echo.
echo Press any key to stop both applications...
pause > nul

taskkill /FI "WindowTitle eq Weather API*" /T /F
taskkill /FI "WindowTitle eq Weather UI*" /T /F
