import { useEffect, useState } from "react";

function Weather() {
  const [weather, setWeather] = useState(null);
  const [city, setCity] = useState("Tashkent");
  const [loading, setLoading] = useState(false);

  const fetchWeather = () => {
    setLoading(true);

    // Open-Meteo API (API key kerak emas)
    // Tashkent: latitude=41.3, longitude=69.2
    fetch(`https://api.open-meteo.com/v1/forecast?latitude=41.3&longitude=69.2&current_weather=true`)
      .then((res) => res.json())
      .then((data) => {
        setWeather(data.current_weather);
        setLoading(false);
      })
      .catch((err) => {
        console.log(err);
        setLoading(false);
      });
  };

  // default fetch on load
  useEffect(() => {
    fetchWeather();
  }, []);

  return (
    <div className="card">
      <h2> Weather</h2>

      <input
        type="text"
        placeholder="City name (not functional here)"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        className="search"
      />

      <button onClick={fetchWeather} className="search" style={{ cursor: "pointer" }}>
        Get Weather
      </button>

      {loading && <p className="loading">Loading...</p>}

      {weather && (
        <div>
          <p>Temperature: {weather.temperature}°C</p>
          <p>Wind speed: {weather.windspeed} km/h</p>
        </div>
      )}

      {!loading && !weather && <p>No data</p>}
    </div>
  );
}

export default Weather;