using Microsoft.AspNetCore.Mvc;
using WeatherApp.Api.Services;

namespace WeatherApp.Api.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class WeatherController : ControllerBase
    {
        private readonly IWeatherService _weatherService;
        private readonly ILogger<WeatherController> _logger;

        public WeatherController(IWeatherService weatherService, ILogger<WeatherController> logger)
        {
            _weatherService = weatherService;
            _logger = logger;
        }

        [HttpGet("cities")]
        public ActionResult<List<string>> GetCities()
        {
            try
            {
                var cities = _weatherService.GetAvailableCities();
                return Ok(cities);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting cities");
                return StatusCode(500, "An error occurred while retrieving cities");
            }
        }

        [HttpGet("{city}")]
        public ActionResult<object> GetWeather(string city)
        {
            try
            {
                var weather = _weatherService.GetWeatherForCity(city);
                return Ok(weather);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Error getting weather for {City}", city);
                return StatusCode(500, $"An error occurred while retrieving weather for {city}");
            }
        }
    }
}
