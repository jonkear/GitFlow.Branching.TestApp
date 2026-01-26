import React from 'react';
import { getWeatherIcon, getConditionText } from '../utils/weatherUtils';

const ExtendedForecast = ({ daily }) => {
  if (!daily || daily.length === 0) return null;

  return (
    <div className="card extended-forecast">
      <h2>7-Day Forecast</h2>
      <div className="forecast-list">
        {daily.map((day, index) => (
          <div key={index} className="forecast-day">
            <div className="day-name">{index === 0 ? 'Today' : day.dayOfWeek}</div>
            <div className="forecast-icon">{getWeatherIcon(day.condition)}</div>
            <div className="forecast-temps">
              <span className="high">{Math.round(day.highTemperature)}°</span>
              <span className="separator">/</span>
              <span className="low">{Math.round(day.lowTemperature)}°</span>
            </div>
            <div className="precipitation">💧 {day.precipitationChance}%</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExtendedForecast;
