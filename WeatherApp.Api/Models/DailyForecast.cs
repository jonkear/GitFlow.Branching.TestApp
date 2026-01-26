namespace WeatherApp.Api.Models
{
    public class DailyForecast
    {
        public DateTime Date { get; set; }
        public string DayOfWeek { get; set; } = string.Empty;
        public double HighTemperature { get; set; }
        public double LowTemperature { get; set; }
        public WeatherCondition Condition { get; set; }
        public int PrecipitationChance { get; set; }
        public int Humidity { get; set; }
        public double WindSpeed { get; set; }
    }
}
