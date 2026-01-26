import React from 'react';
import { getWeatherIcon, convertTemperature, getTemperatureSymbol } from '../utils/weatherUtils';

const HourlyForecast = ({ hourly, unit }) => {
  if (!hourly || hourly.length === 0) return null;

  // Show next 12 hours
  const displayHours = hourly.slice(0, 12);
  const tempSymbol = getTemperatureSymbol(unit);

  const formatTime = (dateString) => {
    const date = new Date(dateString);
    const hours = date.getHours();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours} ${ampm}`;
  };

  return (
    <div className="card hourly-forecast">
      <h2>Hourly Forecast</h2>
      <div className="hourly-scroll">
        {displayHours.map((hour, index) => (
          <div key={index} className="hourly-item">
            <div className="hour-time">{index === 0 ? 'Now' : formatTime(hour.time)}</div>
            <div className="hour-icon">{getWeatherIcon(hour.condition)}</div>
            <div className="hour-temp">{convertTemperature(hour.temperature, unit)}{tempSymbol}</div>
            <div className="hour-precip">💧 {hour.precipitationChance}%</div>
            <div className="hour-wind">💨 {hour.windSpeed}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HourlyForecast;
