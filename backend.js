// Simple Express backend for a portfolio contact form

const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(bodyParser.json());

// Example contact endpoint
app.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    // Here you would normally process/store/send the message
    console.log(`Contact form submitted: ${name}, ${email}, ${message}`);
    res.json({ success: true, message: 'Message received!' });
});

app.get('/', (req, res) => {
    res.send('Portfolio backend is running.');
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});