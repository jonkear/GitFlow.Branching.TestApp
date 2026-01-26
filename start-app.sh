#!/bin/bash

echo "========================================"
echo "Starting Weather Dashboard Application"
echo "========================================"
echo ""

echo "Starting Backend API..."
cd WeatherApp.Api
dotnet run &
API_PID=$!

sleep 5

echo "Starting Frontend..."
cd ../weather-app-ui
npm run dev &
UI_PID=$!

echo ""
echo "========================================"
echo "Both applications are running"
echo ""
echo "Backend API: http://localhost:5000"
echo "Frontend UI: http://localhost:5173"
echo "========================================"
echo ""
echo "Press Ctrl+C to stop both applications..."

# Wait for interrupt
trap "kill $API_PID $UI_PID 2>/dev/null; exit" INT
wait
