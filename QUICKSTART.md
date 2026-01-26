# Quick Start Guide

Get your Weather Dashboard up and running in 5 minutes!

## Prerequisites Check

Before starting, ensure you have:
- ✅ .NET 8.0 SDK or later (`dotnet --version`)
- ✅ Node.js 18+ and npm (`node --version`)
- ✅ Git (`git --version`)

## Option 1: Quick Start (Recommended)

### Windows
Simply double-click the `start-app.bat` file or run:
```bash
start-app.bat
```

### Mac/Linux
Make the script executable and run:
```bash
chmod +x start-app.sh
./start-app.sh
```

This will start both the backend and frontend automatically!

## Option 2: Manual Start

### Terminal 1 - Backend API
```bash
cd WeatherApp.Api
dotnet run
```

Wait for the message: "Now listening on: http://localhost:5000"

### Terminal 2 - Frontend UI
```bash
cd weather-app-ui
npm install  # Only needed first time
npm run dev
```

## Access the Application

Once both are running:

🌐 **Frontend**: http://localhost:5173
📡 **Backend API**: http://localhost:5000

## What You'll See

The Weather Dashboard will load with:
- 🏙️ City selector dropdown (20 cities available)
- 🌡️ Current weather conditions
- 💨 Air quality index
- ⏰ 12-hour forecast
- 📅 7-day extended forecast

## Testing the Application

1. **Change City**: Use the dropdown to select different cities
2. **View Details**: Hover over cards to see interactions
3. **Check Data**: Each city has unique weather data

## Available Cities

New York, Los Angeles, Chicago, Houston, Phoenix, Philadelphia, San Antonio, San Diego, Dallas, San Jose, Austin, Jacksonville, San Francisco, Seattle, Denver, Boston, Portland, Miami, Atlanta, Las Vegas

## API Endpoints

Test the API directly:

### Get All Cities
```bash
curl http://localhost:5000/api/weather/cities
```

### Get Weather for a City
```bash
curl http://localhost:5000/api/weather/Seattle
```

## Troubleshooting

### Backend won't start
```bash
# Check .NET version
dotnet --version

# Should be 8.0 or higher
# Clean and rebuild
cd WeatherApp.Api
dotnet clean
dotnet restore
dotnet build
dotnet run
```

### Frontend won't start
```bash
# Reinstall dependencies
cd weather-app-ui
rm -rf node_modules
npm install
npm run dev
```

### Connection issues
1. Verify backend is running on port 5000
2. Check browser console for errors (F12)
3. Verify CORS is properly configured in Program.cs
4. Try disabling browser extensions

### Port already in use
```bash
# Windows - Kill process on port 5000
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux - Kill process on port 5000
lsof -ti:5000 | xargs kill -9
```

## Next Steps

1. ✅ **Verify Everything Works**: Make sure you can see weather data
2. 📚 **Read the README**: Check out `README.md` for full documentation
3. 🔀 **Setup GitFlow**: Follow `GITHUB_SETUP.md` to configure Git
4. 🚀 **Start Developing**: Try adding a new feature!

## Development Mode

Both applications run in development mode with:
- 🔥 Hot reload (changes automatically refresh)
- 🐛 Detailed error messages
- 📊 Development tools enabled

### Making Changes

**Backend Changes** (C#):
1. Edit files in `WeatherApp.Api/`
2. Save the file
3. Application automatically restarts
4. Refresh browser to see changes

**Frontend Changes** (React):
1. Edit files in `weather-app-ui/src/`
2. Save the file
3. Browser automatically refreshes

## Stopping the Application

### Using start script
Press any key in the terminal window

### Manual stop
Press `Ctrl+C` in both terminal windows

## Building for Production

### Backend
```bash
cd WeatherApp.Api
dotnet publish -c Release -o ./publish
```

### Frontend
```bash
cd weather-app-ui
npm run build
```
Output will be in `weather-app-ui/dist/`

## Sample Feature Ideas

Ready to practice GitFlow? Try adding these:

**Easy**:
- Add more cities
- Change color scheme
- Add loading animations

**Medium**:
- Add temperature unit toggle (°F/°C)
- Add weather search
- Add favorite cities

**Advanced**:
- Add weather comparison
- Add historical data
- Add weather maps

## Getting Help

- 📖 Check `README.md` for detailed documentation
- 🔀 See `GITHUB_SETUP.md` for Git workflow
- 🐛 Check browser console for frontend errors
- 📊 Check terminal for backend errors

## Success Checklist

- [ ] Backend running on http://localhost:5000
- [ ] Frontend running on http://localhost:5173
- [ ] Can see weather dashboard in browser
- [ ] Can change cities in dropdown
- [ ] Weather data updates when changing cities
- [ ] All cards display properly (Current, Air Quality, Hourly, 7-Day)

## Ready to Code!

You're all set! The application is running and ready for you to practice GitFlow branching strategies.

Happy coding! 🎉
