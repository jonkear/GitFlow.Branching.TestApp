import React, { useState, useEffect } from 'react';
import { weatherApi } from './api/weatherApi';
import CitySelector from './components/CitySelector';
import CurrentConditions from './components/CurrentConditions';
import ExtendedForecast from './components/ExtendedForecast';
import AirQuality from './components/AirQuality';
import HourlyForecast from './components/HourlyForecast';
import TemperatureToggle from './components/TemperatureToggle';
import './App.css';

function App() {
  const [cities, setCities] = useState([]);
  const [selectedCity, setSelectedCity] = useState('');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [temperatureUnit, setTemperatureUnit] = useState('F');

  // Fetch available cities on mount
  useEffect(() => {
    const fetchCities = async () => {
      try {
        const citiesList = await weatherApi.getCities();
        setCities(citiesList);
        if (citiesList.length > 0) {
          setSelectedCity(citiesList[0]);
        }
      } catch (err) {
        setError('Failed to load cities. Please make sure the API is running.');
        console.error('Error fetching cities:', err);
      }
    };

    fetchCities();
  }, []);

  // Fetch weather data when city changes
  useEffect(() => {
    const fetchWeather = async () => {
      if (!selectedCity) return;

      setLoading(true);
      setError(null);

      try {
        const data = await weatherApi.getWeatherForCity(selectedCity);
        setWeatherData(data);
      } catch (err) {
        setError(`Failed to load weather for ${selectedCity}`);
        console.error('Error fetching weather:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();
  }, [selectedCity]);

  const handleCityChange = (city) => {
    setSelectedCity(city);
  };

  const handleTemperatureToggle = (unit) => {
    setTemperatureUnit(unit);
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌤️ Weather Dashboard</h1>
        <div className="header-controls">
          <CitySelector 
            cities={cities} 
            selectedCity={selectedCity} 
            onCityChange={handleCityChange} 
          />
          <TemperatureToggle 
            unit={temperatureUnit} 
            onToggle={handleTemperatureToggle} 
          />
        </div>
      </header>

      {error && (
        <div className="error-message">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading">Loading weather data...</div>
      ) : weatherData ? (
        <main className="dashboard">
          <div className="dashboard-row">
            <CurrentConditions current={weatherData.current} unit={temperatureUnit} />
            <AirQuality current={weatherData.current} />
          </div>
          <div className="dashboard-row">
            <HourlyForecast hourly={weatherData.hourly} unit={temperatureUnit} />
          </div>
          <div className="dashboard-row">
            <ExtendedForecast daily={weatherData.daily} unit={temperatureUnit} />
          </div>
        </main>
      ) : null}

      <footer className="app-footer">
        <p>Weather data refreshes automatically • Sample data for testing</p>
      </footer>
    </div>
  );
}

export default App;

