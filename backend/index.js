const express = require('express');
const cors = require('cors');
const weatherRouter = require('./routes/weather');
const convertRouter = require('./routes/convert');
const quoteRouter = require('./routes/quote');

const app = express();
app.use(cors());
app.use(express.json());

app.use('/api/weather', weatherRouter);
app.use('/api/convert', convertRouter);
app.use('/api/quote', quoteRouter);

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
    console.log(`InfoHub backend running on port ${PORT}`);
});
