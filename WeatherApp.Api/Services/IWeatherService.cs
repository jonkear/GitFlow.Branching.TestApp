using WeatherApp.Api.Models;

namespace WeatherApp.Api.Services
{
    public interface IWeatherService
    {
        WeatherData GetWeatherForCity(string city);
        List<string> GetAvailableCities();
    }
}
