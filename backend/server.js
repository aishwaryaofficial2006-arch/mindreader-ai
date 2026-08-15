const express = require('express');
const cors = require('cors');
require('dotenv').config();

const gameRoutes = require('./routes');

const app = express();

app.use(cors());
app.use(express.json());

app.use(gameRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});