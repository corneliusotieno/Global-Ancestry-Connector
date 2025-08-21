const express = require('express');
const cors = require('cors');
require('dotenv').config();

const app = express();

// Init Middleware
app.use(cors()); // Allow cross-origin requests
app.use(express.json({ extended: false })); // Allow us to accept JSON data in the body

// Define Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/people', require('./routes/people'));

app.get('/', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));