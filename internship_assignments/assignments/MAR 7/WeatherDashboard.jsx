import React, { useState } from "react";

function WeatherDashboard() {
  const [weather, setWeather] = useState("Sunny");

  return (
    <div>
      <h1>Weather Dashboard</h1>

      <button onClick={() => setWeather("Sunny")}>Sunny</button>
      <button onClick={() => setWeather("Rainy")}>Rainy</button>

      <h2>{weather}</h2>
    </div>
  );
}

export default WeatherDashboard;