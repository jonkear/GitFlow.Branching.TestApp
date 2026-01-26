# Weather Dashboard Application

A full-stack weather application built with C# ASP.NET Core backend and React frontend, perfect for testing GitFlow branching strategies.

## Features

- **Current Conditions**: Live weather with temperature, feels like, humidity, wind, dew point, and wind chill
- **7-Day Forecast**: Extended weather outlook with highs, lows, and precipitation chances
- **Hourly Forecast**: 12-hour forecast with detailed conditions
- **Air Quality Index**: Real-time air quality monitoring with color-coded indicators
- **Multiple Locations**: Support for 20 major US cities
- **Responsive Design**: Beautiful, modern UI that works on all devices

## Technology Stack

### Backend
- C# ASP.NET Core 8.0 Web API
- Sample data service (no database required)
- RESTful API endpoints
- CORS enabled for frontend communication

### Frontend
- React 18
- Vite build tool
- Modern CSS with responsive design
- Component-based architecture

## Project Structure

```
GitFlow.Branching.TestApp/
├── WeatherApp.Api/              # C# Backend
│   ├── Controllers/
│   │   └── WeatherController.cs
│   ├── Models/
│   │   ├── CurrentWeather.cs
│   │   ├── HourlyForecast.cs
│   │   ├── DailyForecast.cs
│   │   ├── WeatherData.cs
│   │   └── WeatherCondition.cs
│   ├── Services/
│   │   ├── IWeatherService.cs
│   │   └── WeatherService.cs
│   └── Program.cs
│
└── weather-app-ui/              # React Frontend
    ├── src/
    │   ├── api/
    │   │   └── weatherApi.js
    │   ├── components/
    │   │   ├── CurrentConditions.jsx
    │   │   ├── ExtendedForecast.jsx
    │   │   ├── HourlyForecast.jsx
    │   │   ├── AirQuality.jsx
    │   │   └── CitySelector.jsx
    │   ├── utils/
    │   │   └── weatherUtils.js
    │   ├── App.jsx
    │   ├── App.css
    │   └── main.jsx
    └── package.json
```

## Getting Started

### Prerequisites
- .NET 8.0 SDK or later
- Node.js 18+ and npm
- Git

### Backend Setup

1. Navigate to the API directory:
```bash
cd WeatherApp.Api
```

2. Restore dependencies:
```bash
dotnet restore
```

3. Run the API (it will start on http://localhost:5000):
```bash
dotnet run
```

The API will be available at:
- HTTP: http://localhost:5000
- HTTPS: https://localhost:5001

### Frontend Setup

1. Navigate to the UI directory:
```bash
cd weather-app-ui
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The React app will be available at http://localhost:5173

## API Endpoints

### Get Available Cities
```
GET /api/weather/cities
```
Returns a list of all available cities.

### Get Weather for City
```
GET /api/weather/{city}
```
Returns complete weather data for the specified city including current conditions, hourly forecast, and 7-day forecast.

Example:
```
GET /api/weather/New York
```

## Available Cities

The application includes weather data for 20 major US cities:
- New York
- Los Angeles
- Chicago
- Houston
- Phoenix
- Philadelphia
- San Antonio
- San Diego
- Dallas
- San Jose
- Austin
- Jacksonville
- San Francisco
- Seattle
- Denver
- Boston
- Portland
- Miami
- Atlanta
- Las Vegas

## GitFlow Branching Strategy

This application is ideal for practicing GitFlow:

### Branch Structure
- `main`: Production-ready code
- `develop`: Integration branch for features
- `feature/*`: New features
- `release/*`: Release preparation
- `hotfix/*`: Production bug fixes

### Example Workflow

1. **Start a new feature:**
```bash
git checkout develop
git checkout -b feature/add-weather-alerts
# Make changes
git add .
git commit -m "Add weather alerts feature"
git push origin feature/add-weather-alerts
```

2. **Create a release:**
```bash
git checkout develop
git checkout -b release/v1.0.0
# Update version numbers, final testing
git commit -m "Prepare release v1.0.0"
git checkout main
git merge release/v1.0.0
git tag v1.0.0
git checkout develop
git merge release/v1.0.0
```

3. **Create a hotfix:**
```bash
git checkout main
git checkout -b hotfix/fix-temperature-display
# Fix the bug
git commit -m "Fix temperature display rounding"
git checkout main
git merge hotfix/fix-temperature-display
git tag v1.0.1
git checkout develop
git merge hotfix/fix-temperature-display
```

## Development Tips

### Backend Development
- Models are in `WeatherApp.Api/Models/`
- Business logic is in `WeatherApp.Api/Services/`
- API endpoints are in `WeatherApp.Api/Controllers/`
- Sample data is generated on startup

### Frontend Development
- React components are in `src/components/`
- API calls are centralized in `src/api/weatherApi.js`
- Utility functions are in `src/utils/`
- CSS is modular in `App.css`

### Testing Changes
1. Make changes to backend or frontend
2. Test locally
3. Commit to feature branch
4. Create pull request to develop branch
5. Merge and test on develop
6. Create release branch when ready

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

The production build will be in the `dist/` folder.

## Troubleshooting

### Backend not starting
- Ensure .NET 8.0 SDK is installed: `dotnet --version`
- Check if port 5000 is available
- Review console output for errors

### Frontend not connecting to backend
- Verify backend is running on http://localhost:5000
- Check CORS configuration in Program.cs
- Ensure API_BASE_URL in weatherApi.js matches backend URL

### Build errors
- Clear node_modules and reinstall: `rm -rf node_modules && npm install`
- Clear .NET cache: `dotnet clean`

## Contributing

1. Fork the repository
2. Create a feature branch from develop
3. Make your changes
4. Test thoroughly
5. Create a pull request to develop

## License

This is a sample application for testing GitFlow branching strategies.

## Future Enhancements

Potential features to practice GitFlow:
- [ ] Add weather alerts
- [ ] Implement user preferences
- [ ] Add weather maps
- [ ] Include historical data
- [ ] Add unit tests
- [ ] Implement caching
- [ ] Add authentication
- [ ] Create mobile app version
