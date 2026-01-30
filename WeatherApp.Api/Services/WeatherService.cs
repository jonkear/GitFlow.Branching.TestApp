using WeatherApp.Api.Models;

namespace WeatherApp.Api.Services
{
    public class WeatherService : IWeatherService
    {
        private readonly Dictionary<string, WeatherData> _weatherCache;
        private readonly Random _random;

        public WeatherService()
        {
            _random = new Random();
            _weatherCache = new Dictionary<string, WeatherData>();
            InitializeSampleData();
        }

        public List<string> GetAvailableCities()
        {
            return _weatherCache.Keys.ToList();
        }

        public WeatherData GetWeatherForCity(string city)
        {
            if (_weatherCache.TryGetValue(city, out var weather))
            {
                return weather;
            }

            // Return a default city if not found
            return _weatherCache["New York"];
        }

        private void InitializeSampleData()
        {
            var cities = new[]
            {
                "New York", "Los Angeles", "Chicago", "Houston", "Phoenix",
                "Philadelphia", "San Antonio", "San Diego", "Dallas", "San Jose",
                "Austin", "Jacksonville", "San Francisco", "Seattle", "Denver",
                "Boston", "Portland", "Miami", "Atlanta", "Las Vegas"
            };

            foreach (var city in cities)
            {
                _weatherCache[city] = GenerateWeatherData(city);
            }
        }

        private WeatherData GenerateWeatherData(string city)
        {
            var now = DateTime.Now;
            var baseTemp = _random.Next(40, 85);
            var condition = (WeatherCondition)_random.Next(0, 8);
            var humidity = _random.Next(30, 90);
            var windSpeed = _random.Next(5, 25);

            var current = new CurrentWeather
            {
                City = city,
                Temperature = baseTemp,
                FeelsLike = baseTemp + _random.Next(-5, 5),
                DewPoint = baseTemp - _random.Next(10, 20),
                WindChill = baseTemp - _random.Next(0, 10),
                Humidity = humidity,
                WindSpeed = windSpeed,
                PrecipitationChance = _random.Next(0, 100),
                WindDirection = GetRandomWindDirection(),
                Condition = condition,
                AirQualityIndex = _random.Next(20, 150),
                AirQualityDescription = GetAirQualityDescription(_random.Next(20, 150)),
                LastUpdated = now
            };

            var hourly = new List<HourlyForecast>();
            for (int i = 0; i < 24; i++)
            {
                var hourTemp = baseTemp + _random.Next(-8, 8);
                hourly.Add(new HourlyForecast
                {
                    Time = now.AddHours(i),
                    Temperature = hourTemp,
                    FeelsLike = hourTemp + _random.Next(-3, 3),
                    Condition = (WeatherCondition)_random.Next(0, 8),
                    Humidity = _random.Next(30, 90),
                    WindSpeed = _random.Next(5, 25),
                    PrecipitationChance = _random.Next(0, 100)
                });
            }

            var daily = new List<DailyForecast>();
            for (int i = 0; i < 7; i++)
            {
                var date = now.AddDays(i);
                daily.Add(new DailyForecast
                {
                    Date = date,
                    DayOfWeek = date.DayOfWeek.ToString(),
                    HighTemperature = baseTemp + _random.Next(0, 15),
                    LowTemperature = baseTemp - _random.Next(10, 20),
                    Condition = (WeatherCondition)_random.Next(0, 8),
                    PrecipitationChance = _random.Next(0, 100),
                    Humidity = _random.Next(30, 90),
                    WindSpeed = _random.Next(5, 30)
                });
            }

            return new WeatherData
            {
                Current = current,
                Hourly = hourly,
                Daily = daily
            };
        }

        private string GetRandomWindDirection()
        {
            var directions = new[] { "N", "NE", "E", "SE", "S", "SW", "W", "NW" };
            return directions[_random.Next(directions.Length)];
        }

        private string GetAirQualityDescription(int aqi)
        {
            return aqi switch
            {
                <= 50 => "Good",
                <= 100 => "Moderate",
                <= 150 => "Unhealthy for Sensitive Groups",
                <= 200 => "Unhealthy",
                <= 300 => "Very Unhealthy",
                _ => "Hazardous"
            };
        }
    }
}
