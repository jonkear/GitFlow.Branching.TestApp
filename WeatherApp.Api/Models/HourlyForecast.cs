namespace WeatherApp.Api.Models
{
    public class HourlyForecast
    {
        public DateTime Time { get; set; }
        public double Temperature { get; set; }
        public double FeelsLike { get; set; }
        public WeatherCondition Condition { get; set; }
        public int Humidity { get; set; }
        public double WindSpeed { get; set; }
        public int PrecipitationChance { get; set; }
    }
}
