const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { connectDB } = require('./db');
const appealsRouter = require('./routes/appeals');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/appeals', appealsRouter);

// Generic error handler (catches anything that slips past route try/catch)
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});

const PORT = process.env.PORT || 5000;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`🚀 Server running on http://localhost:${PORT}`);
    });
  })
  .catch(() => {
    console.error('Server not started because MongoDB connection failed.');
    process.exit(1);
  });
