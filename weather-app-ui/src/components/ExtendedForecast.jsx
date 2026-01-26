import React from 'react';
import { getWeatherIcon, getConditionText, convertTemperature, getTemperatureSymbol } from '../utils/weatherUtils';

const ExtendedForecast = ({ daily, unit }) => {
  if (!daily || daily.length === 0) return null;

  const tempSymbol = getTemperatureSymbol(unit);

  return (
    <div className="card extended-forecast">
      <h2>7-Day Forecast</h2>
      <div className="forecast-list">
        {daily.map((day, index) => (
          <div key={index} className="forecast-day">
            <div className="day-name">{index === 0 ? 'Today' : day.dayOfWeek}</div>
            <div className="forecast-icon">{getWeatherIcon(day.condition)}</div>
            <div className="forecast-temps">
              <span className="high">{convertTemperature(day.highTemperature, unit)}{tempSymbol}</span>
              <span className="separator">/</span>
              <span className="low">{convertTemperature(day.lowTemperature, unit)}{tempSymbol}</span>
            </div>
            <div className="precipitation">💧 {day.precipitationChance}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExtendedForecast;
