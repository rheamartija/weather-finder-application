import React, { useState } from "react";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "08674cf66f8e74014ef7760b9a352513";

  const getWeather = async () => {
    try {
      setLoading(true);
      setError("");
      setWeather(null);

      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      if (!response.ok) {
        throw new Error("City not found");
      }

      const data = await response.json();

      setWeather(data);
    } catch (err) {
      setError("City not found");
    } finally {
      setLoading(false);
    }
  };

  const weatherCondition =
    weather?.weather[0].main.toLowerCase() || "default";

  return (
    <div className={`App ${weatherCondition}`}>
      <h1>Weather App</h1>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <button onClick={getWeather}>Get Weather</button>

      {loading && <p>Loading...</p>}

      {error && <p>{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>{weather.name}</h2>

          <p>
            <strong>Temperature:</strong> {weather.main.temp} °C
          </p>

          <p>
            <strong>Condition:</strong>{" "}
            {weather.weather[0].description}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;