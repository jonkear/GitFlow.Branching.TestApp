namespace WeatherApp.Api.Models
{
    public class CurrentWeather
    {
        public string City { get; set; } = string.Empty;
        public double Temperature { get; set; }
        public double FeelsLike { get; set; }
        public double DewPoint { get; set; }
        public double WindChill { get; set; }
        public double PrecipitationChance { get; set; }
        public int Humidity { get; set; }
        public double WindSpeed { get; set; }
        public string WindDirection { get; set; } = string.Empty;
        public WeatherCondition Condition { get; set; }
        public int AirQualityIndex { get; set; }
        public string AirQualityDescription { get; set; } = string.Empty;
        public DateTime LastUpdated { get; set; }
    }
}
