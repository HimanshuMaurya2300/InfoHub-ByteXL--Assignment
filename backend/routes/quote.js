const express = require('express');
const router = express.Router();

const fallbackQuotes = [
    { text: "The only way to do great work is to love what you do. — Steve Jobs" },
    { text: "Don't watch the clock; do what it does. Keep going. — Sam Levenson" },
    { text: "You are never too old to set another goal or to dream a new dream. — C.S. Lewis" }
];

router.get('/', async (req, res) => {
    try {
        const resp = await fetch('https://dummyjson.com/quotes/random');
        if (!resp.ok) {
            throw new Error(`DummyJSON API returned status ${resp.status}`);
        }

        const data = await resp.json();

        if (!data.quote || !data.author) {
            throw new Error('DummyJSON API response missing quote or author');
        }

        const text = `${data.quote} — ${data.author}`;
        res.json({ quote: { text } });
    }
    catch (err) {
        console.error('Quote fetch error:', err.message);
        const fallback = fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
        res.json({ quote: fallback });
    }
});

module.exports = router;
