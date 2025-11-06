import React, { useState } from 'react';

export default function Weather() {
    const [city, setCity] = useState('');
    const [data, setData] = useState(null);
    const [status, setStatus] = useState('idle'); // idle | loading | error | done
    const [error, setError] = useState('');

    async function fetchWeather(e) {
        e?.preventDefault();
        setStatus('loading');
        setError('');
        setData(null);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/weather?city=${encodeURIComponent(city)}`);
            const json = await res.json();
            if (!res.ok) {
                setStatus('error');
                setError(json.error || 'Unknown error');
                return;
            }
            setData(json);
            setStatus('done');
        } catch (err) {
            setStatus('error');
            setError('Network error');
            console.error(err);
        }
    }

    return (
        <>
            <form onSubmit={fetchWeather} className="controls">
                <input value={city} onChange={e => setCity(e.target.value)} placeholder="Enter city (e.g. Delhi)" />
                <button type="submit">Get Weather</button>
            </form>

            <div className="result">
                {status === 'loading' && <div className="loading">Fetching weather…</div>}
                {status === 'error' && <div className="error">Error: {error}</div>}
                {status === 'done' && data && (
                    <div style={{display:"flex", flexDirection:"column", gap:"5px", marginTop: "1.5rem"}}>
                        <div><strong>Location:</strong> {data.location}</div>
                        <div><strong>Temperature:</strong> {data.temperature_c} °C</div>
                        <div><strong>Wind speed:</strong> {data.windspeed_kmh} km/h</div>
                        <div><small>Updated At: {data.time}</small></div>
                    </div>
                )}
            </div>
        </>
    );
}
