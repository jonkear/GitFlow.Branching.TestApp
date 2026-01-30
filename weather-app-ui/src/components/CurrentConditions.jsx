import React from 'react';
import { getWeatherIcon, getConditionText, convertTemperature, getTemperatureSymbol } from '../utils/weatherUtils';

const CurrentConditions = ({ current, unit }) => {
  if (!current) return null;

  const tempSymbol = getTemperatureSymbol(unit);

  return (
    <div className="card current-conditions">
      <h2>Current Conditions</h2>
      <div className="current-main">
        <div className="temp-display">
          <span className="weather-icon-large">{getWeatherIcon(current.condition)}</span>
          <div className="temp-info">
            <div className="current-temp">{convertTemperature(current.temperature, unit)}{tempSymbol}</div>
            <div className="condition-text">{getConditionText(current.condition)}</div>
          </div>
        </div>
        <div className="feels-like">Feels like {convertTemperature(current.feelsLike, unit)}{tempSymbol}</div>
      </div>
      
      <div className="weather-details">
        <div className="detail-item">
          <span className="detail-label">Humidity</span>
          <span className="detail-value">{current.humidity}%</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind</span>
          <span className="detail-value">{current.windSpeed} mph {current.windDirection}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Dew Point</span>
          <span className="detail-value">{convertTemperature(current.dewPoint, unit)}{tempSymbol}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Wind Chill</span>
          <span className="detail-value">{convertTemperature(current.windChill, unit)}{tempSymbol}</span>
        </div>
        <div className="detail-item">
          <span className="detail-label">Precipitation Chance</span>
          <span className="detail-value">{current.precipitationChance}%</span>
        </div>
      </div>
    </div>
  );
};

export default CurrentConditions;
