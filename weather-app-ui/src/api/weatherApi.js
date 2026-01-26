const API_BASE_URL = 'http://localhost:5000';

export const weatherApi = {
  getCities: async () => {
    const response = await fetch(`${API_BASE_URL}/api/weather/cities`);
    if (!response.ok) {
      throw new Error('Failed to fetch cities');
    }
    return response.json();
  },

  getWeatherForCity: async (city) => {
    const response = await fetch(`${API_BASE_URL}/api/weather/${encodeURIComponent(city)}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch weather for ${city}`);
    }
    return response.json();
  }
};
