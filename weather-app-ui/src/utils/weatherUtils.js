export const getWeatherIcon = (condition) => {
  switch (condition) {
    case 'Sunny':
      return '☀️';
    case 'PartlyCloudy':
      return '⛅';
    case 'Cloudy':
      return '☁️';
    case 'RainShowers':
      return '🌧️';
    case 'SnowShowers':
      return '🌨️';
    case 'Thunderstorms':
      return '⛈️';
    case 'Foggy':
      return '🌫️';
    case 'Windy':
      return '💨';
    default:
      return '🌤️';
  }
};

export const getConditionText = (condition) => {
  switch (condition) {
    case 'PartlyCloudy':
      return 'Partly Cloudy';
    case 'RainShowers':
      return 'Rain Showers';
    case 'SnowShowers':
      return 'Snow Showers';
    default:
      return condition;
  }
};

export const getAirQualityColor = (aqi) => {
  if (aqi <= 50) return '#00e400';
  if (aqi <= 100) return '#ffff00';
  if (aqi <= 150) return '#ff7e00';
  if (aqi <= 200) return '#ff0000';
  if (aqi <= 300) return '#8f3f97';
  return '#7e0023';
};

export const convertTemperature = (temperature, unit) => {
  if (unit === 'C') {
    return Math.round((temperature - 32) * 5 / 9);
  }
  return Math.round(temperature);
};

export const getTemperatureSymbol = (unit) => {
  return unit === 'C' ? '°C' : '°F';
};
