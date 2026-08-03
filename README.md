# Weather API (Training Project)

A tiny Express.js API that wraps the free [Open-Meteo](https://open-meteo.com/) weather service.
No API key required — great for learning how APIs work.

## How it works

1. Your app calls **our** API: `GET /weather?city=Nablus`
2. Our server calls **Open-Meteo's** API twice:
   - Geocoding API → turns "Nablus" into latitude/longitude
   - Forecast API → gets the current weather for those coordinates
3. Our server simplifies the response and sends back clean JSON.

This is the core pattern behind almost every "API wrapper" service you'll ever build.

## Setup

```bash
npm install
npm start
```

Server will run at: `http://localhost:3000`

## Try it

In your browser, Postman, or curl:

```bash
curl "http://localhost:3000/weather?city=Nablus"
```

Example response:

```json
{
  "city": "Nablus",
  "country": "Palestine",
  "temperature_celsius": 31.2,
  "windspeed_kmh": 8.4,
  "observed_at": "2026-08-03T12:00"
}
```

Try other cities too:
```bash
curl "http://localhost:3000/weather?city=Tokyo"
curl "http://localhost:3000/weather?city=Paris"
```

Missing city → 400 error:
```bash
curl "http://localhost:3000/weather"
```

Invalid city → 404 error:
```bash
curl "http://localhost:3000/weather?city=Atlantis"
```

## Key concepts this demonstrates

| Concept | Where in the code |
|---|---|
| Consuming an external API | `getCoordinates()`, `getWeather()` — using `fetch` |
| Query parameters | `req.query.city` |
| Building your own endpoint | `app.get("/weather", ...)` |
| HTTP status codes | 200 (OK), 400 (Bad Request), 404 (Not Found) |
| Async/await for API calls | `async function`, `await fetch(...)` |
| JSON responses | `res.json({...})` |

## Next steps to extend this training project

- Add a 5-day forecast endpoint: `/forecast?city=...&days=5`
- Add caching so repeated requests for the same city don't hit Open-Meteo every time
- Add rate limiting
- Deploy it (Render, Railway, Vercel) so it's a real public API
- Add an API key requirement for *your* API, to learn authentication
