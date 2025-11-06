const express = require('express');
const router = express.Router();

router.get('/', async (req, res) => {
    const amount = parseFloat(req.query.amount || '0');
    const to = (req.query.to || '').toUpperCase();

    if (!amount || isNaN(amount) || amount <= 0) {
        return res.status(400).json({ error: 'Invalid amount' });
    }

    if (!['USD', 'EUR'].includes(to)) {
        return res.status(400).json({ error: 'Invalid target currency. Use USD or EUR.' });
    }

    try {
        const apiUrl = `https://open.er-api.com/v6/latest/INR`;
        const apiResp = await fetch(apiUrl);
        const apiData = await apiResp.json();

        if (!apiData || !apiData.rates || !apiData.rates[to]) {
            return res.status(500).json({ error: 'Failed to fetch conversion rate' });
        }

        const rate = apiData.rates[to];
        const converted = amount * rate;

        res.json({
            query: { amount, from: 'INR', to },
            info: { rate },
            result: converted,
            date: new Date().toISOString().split('T')[0],
        });
    } 
    catch (err) {
        console.error('Conversion API error:', err);
        res.status(500).json({ error: 'Server error while converting currency' });
    }
});

module.exports = router;
