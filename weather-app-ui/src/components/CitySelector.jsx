import React from 'react';

const CitySelector = ({ cities, selectedCity, onCityChange }) => {
  return (
    <div className="city-selector">
      <label htmlFor="city-select">Select Location:</label>
      <select 
        id="city-select" 
        value={selectedCity} 
        onChange={(e) => onCityChange(e.target.value)}
        className="city-dropdown"
      >
        {cities.map((city) => (
          <option key={city} value={city}>
            {city}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CitySelector;
