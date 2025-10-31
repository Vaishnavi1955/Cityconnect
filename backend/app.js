const express = require('express');
const cors = require('cors');
const authRoutes = require('./routes/authRoutes');

const app = express();

app.use(cors());
app.use(express.json()); // VERY IMPORTANT for parsing JSON body

// Mount route
app.use('/api/auth', authRoutes); // So full URL becomes: /api/auth/register

module.exports = app;
