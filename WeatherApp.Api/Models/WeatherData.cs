namespace WeatherApp.Api.Models
{
    public class WeatherData
    {
        public CurrentWeather Current { get; set; } = new CurrentWeather();
        public List<HourlyForecast> Hourly { get; set; } = new List<HourlyForecast>();
        public List<DailyForecast> Daily { get; set; } = new List<DailyForecast>();
    }
}
