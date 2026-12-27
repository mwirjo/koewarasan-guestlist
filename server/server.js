const path = require('path');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const connectDB = require('./config/db');
const guestRoutes = require('./routes/guests');
const rsvpRoutes = require('./routes/rsvp');
const adminRoutes = require('./routes/admin');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

const publicDir = path.join(__dirname, '..', 'public');
app.use(express.static(publicDir));

app.use('/api/guests', guestRoutes);
app.use('/api/rsvp', rsvpRoutes);
app.use('/api', adminRoutes);

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'koewarasan-guestlist' });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(publicDir, 'index.html'));
});

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Koewarasan Guestlist server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB startup error:', err.message);
    process.exit(1);
  });
