// server.js
// A simple training API that wraps the free Open-Meteo weather service.

const express = require("express");
const fetch = require("node-fetch"); // used to call external APIs

const app = express();
const PORT = 3000;

// ------------------------------------------------------------------
// STEP 1: A helper function that CONSUMES an external API
// (Open-Meteo has two parts: geocoding = turn a city name into lat/lon,
// then forecast = get weather for that lat/lon)
// ------------------------------------------------------------------
async function getCoordinates(city) {
  const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=1`;
  const res = await fetch(url);
  const data = await res.json();

  if (!data.results || data.results.length === 0) {
    throw new Error(`City "${city}" not found`);
  }

  const { latitude, longitude, name, country } = data.results[0];
  return { latitude, longitude, name, country };
}

async function getWeather(latitude, longitude) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true`;
  const res = await fetch(url);
  const data = await res.json();
  return data.current_weather; // { temperature, windspeed, weathercode, time, ... }
}

// ------------------------------------------------------------------
// STEP 2: EXPOSE our own API endpoint
// Example: GET http://localhost:3000/weather?city=Nablus
// ------------------------------------------------------------------
app.get("/weather", async (req, res) => {
  const city = req.query.city; // read the "city" query parameter

  if (!city) {
    // 400 = Bad Request (client sent an invalid request)
    return res.status(400).json({ error: "Please provide a 'city' query parameter, e.g. /weather?city=Nablus" });
  }

  try {
    const location = await getCoordinates(city);
    const weather = await getWeather(location.latitude, location.longitude);

    // Send back a clean, simplified JSON response
    res.status(200).json({
      city: location.name,
      country: location.country,
      temperature_celsius: weather.temperature,
      windspeed_kmh: weather.windspeed,
      observed_at: weather.time,
    });
  } catch (err) {
    // 404 = Not Found (e.g. city doesn't exist)
    res.status(404).json({ error: err.message });
  }
});

// A simple root route, just to check the server is alive
app.get("/", (req, res) => {
  res.send("Weather API is running. Try /weather?city=Nablus");
});

app.listen(PORT, () => {
  console.log(`Weather API listening at http://localhost:${PORT}`);
});
