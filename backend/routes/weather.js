const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const city = (req.query.city || '').trim();

    if (!city) {
        return res.status(400).json({ error: 'Missing city parameter' });
    }

    try {
        const geoUrl = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(city)}&limit=1`;
        const geoResp = await fetch(geoUrl, { headers: { 'User-Agent': 'InfoHub-App/1.0' } });
        const geoData = await geoResp.json();

        if (!geoData || geoData.length === 0) {
            return res.status(404).json({ error: 'City not found' });
        }

        const { lat, lon, display_name } = geoData[0];

        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;
        const weatherResp = await fetch(weatherUrl);
        const weatherData = await weatherResp.json();

        if (!weatherData || !weatherData.current_weather) {
            return res.status(500).json({ error: 'Weather data unavailable' });
        }

        const { temperature, windspeed, winddirection, weathercode, time } = weatherData.current_weather;

        const utcDate = new Date(`${time}Z`);

        const istTime = utcDate.toLocaleString('en-IN', {
            timeZone: 'Asia/Kolkata',
            hour: '2-digit',
            minute: '2-digit',
            hour12: true,
            day: '2-digit',
            month: 'short',
            year: 'numeric'
        });

        res.json({
            location: display_name,
            temperature_c: temperature,
            windspeed_kmh: windspeed,
            winddirection,
            weather_code: weathercode,
            time: istTime
        });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Server error getting weather' });
    }
});

module.exports = router;
