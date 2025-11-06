import React, { useState } from 'react';

export default function Converter() {
    const [amount, setAmount] = useState();
    const [to, setTo] = useState('USD');
    const [status, setStatus] = useState('idle');
    const [result, setResult] = useState(null);
    const [error, setError] = useState('');

    async function convert(e) {
        e?.preventDefault();
        setStatus('loading');
        setError('');
        setResult(null);
        try {
            const res = await fetch(`${import.meta.env.VITE_API_URL}/api/convert?amount=${amount}&to=${to}`);
            const json = await res.json();
            if (!res.ok) {
                setStatus('error');
                setError(json.error || 'Conversion error');
                return;
            }
            setResult(json);
            setStatus('done');
        } catch (err) {
            setStatus('error');
            setError('Network error');
            console.error(err);
        }
    }

    return (
        <>
            <form onSubmit={convert} className="controls">
                <input 
                    type="number" 
                    value={amount} 
                    onChange={e => setAmount(e.target.value)}
                    min="0"
                    placeholder='Enter amount in INR'
                />
                <select value={to} onChange={e => setTo(e.target.value)}>
                    <option value="USD" style={{background: "#0f172a"}}>USD</option>
                    <option value="EUR" style={{background: "#0f172a"}}>EUR</option>
                </select>
                <button type="submit">Convert INR → {to}</button>
            </form>

            <div className="result">
                {status === 'loading' && <div className="loading">Converting…</div>}
                {status === 'error' && <div className="error">Error: {error}</div>}
                {status === 'done' && result && (
                    <div style={{marginTop: "1.5rem"}}>
                        <div>
                            <strong>{result.query.amount} INR</strong> → <strong>{result.result.toFixed(2)} {result.query.to}</strong>
                        </div>
                        <div><small>Rate: {result.info.rate ? result.info.rate : 'N/A'}</small></div>
                    </div>
                )}
            </div>
        </>
    );
}
