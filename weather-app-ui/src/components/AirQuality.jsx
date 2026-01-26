import React from 'react';
import { getAirQualityColor } from '../utils/weatherUtils';

const AirQuality = ({ current }) => {
  if (!current) return null;

  const aqiColor = getAirQualityColor(current.airQualityIndex);

  return (
    <div className="card air-quality">
      <h2>Air Quality</h2>
      <div className="aqi-display">
        <div className="aqi-circle" style={{ borderColor: aqiColor }}>
          <div className="aqi-value" style={{ color: aqiColor }}>
            {current.airQualityIndex}
          </div>
        </div>
        <div className="aqi-description">
          <div className="aqi-status" style={{ color: aqiColor }}>
            {current.airQualityDescription}
          </div>
          <div className="aqi-label">AQI Index</div>
        </div>
      </div>
      <div className="aqi-scale">
        <div className="scale-item">
          <div className="scale-color" style={{ backgroundColor: '#00e400' }}></div>
          <span>Good (0-50)</span>
        </div>
        <div className="scale-item">
          <div className="scale-color" style={{ backgroundColor: '#ffff00' }}></div>
          <span>Moderate (51-100)</span>
        </div>
        <div className="scale-item">
          <div className="scale-color" style={{ backgroundColor: '#ff7e00' }}></div>
          <span>Unhealthy (101-150)</span>
        </div>
      </div>
    </div>
  );
};

export default AirQuality;
