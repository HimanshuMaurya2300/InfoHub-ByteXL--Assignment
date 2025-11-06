import React, { useState } from 'react';

export default function Quotes() {
    const [quote, setQuote] = useState(null);
    const [status, setStatus] = useState('idle');

    async function getQuote() {
        setStatus('loading');
        setQuote(null);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/quote`);
            const json = await res.json();
            setQuote(json.quote);
            setStatus('done');
        } catch (err) {
            setQuote({ text: 'Could not fetch quote. Keep going!' });
            setStatus('done');
            console.error(err);
        }
    }

    return (
        <>
            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                <button onClick={getQuote}>Get Motivational Quote</button>
                <small>Click for a fresh quote</small>
            </div>

            <div className="result">
                {status === 'loading' && <div className="loading">Loading quote…</div>}
                {status === 'done' && quote && (
                    <div className="quote-text">“{quote.text}”</div>
                )}
            </div>
        </>
    );
}
