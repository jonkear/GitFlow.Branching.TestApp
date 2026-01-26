import React from 'react';

const TemperatureToggle = ({ unit, onToggle }) => {
  return (
    <div className="temperature-toggle">
      <button 
        className={`toggle-btn ${unit === 'F' ? 'active' : ''}`}
        onClick={() => onToggle('F')}
      >
        °F
      </button>
      <button 
        className={`toggle-btn ${unit === 'C' ? 'active' : ''}`}
        onClick={() => onToggle('C')}
      >
        °C
      </button>
    </div>
  );
};

export default TemperatureToggle;
