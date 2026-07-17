// server.js
const express = require('express');
require('dotenv').config();
const taskRoutes = require('./routes/taskRoutes');

const app = express();
app.use(express.json());

// Serve static files out of the public folder automatically
app.use(express.static('public'));

// Bind your modular task routes to the /api/tasks path
app.use('/api/tasks', taskRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Task Manager Server running on port ${PORT}`));