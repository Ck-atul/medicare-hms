// server.js — Entry point
// Responsibilities: configure Express, mount routes, start server.
// Business logic lives in controllers/, DB queries live in models/.

require('dotenv').config();

const express = require('express');
const cors    = require('cors');

// Initialise DB pool on startup (logs connection success/failure)
require('./db');

const patientsRouter     = require('./routes/patients');
const doctorsRouter      = require('./routes/doctors');
const appointmentsRouter = require('./routes/appointments');

const app  = express();
const PORT = process.env.PORT || 5000;

// ─── Middleware ──────────────────────────────────────────────
app.use(cors({
  origin:       ['http://localhost:5173', 'http://localhost:3000'],
  methods:      ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization'],
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger (dev only)
if (process.env.NODE_ENV !== 'production') {
  app.use((req, _res, next) => {
    console.log(`  → ${req.method.padEnd(7)} ${req.url}`);
    next();
  });
}

// ─── Routes ─────────────────────────────────────────────────
app.use('/api/patients',     patientsRouter);
app.use('/api/doctors',      doctorsRouter);
app.use('/api/appointments', appointmentsRouter);

// ─── Health check ────────────────────────────────────────────
app.get('/api/health', async (_req, res) => {
  try {
    const db = require('./db');
    await db.query('SELECT 1');
    res.json({
      success:   true,
      status:    'healthy',
      service:   'Hospital Management System API',
      database:  'connected',
      timestamp: new Date().toISOString(),
    });
  } catch (err) {
    res.status(503).json({
      success:  false,
      status:   'unhealthy',
      database: 'disconnected',
      error:    err.message,
    });
  }
});

// ─── 404 ─────────────────────────────────────────────────────
app.use((_req, res) => {
  res.status(404).json({ success: false, message: 'Route not found' });
});

// ─── Global error handler ────────────────────────────────────
app.use((err, _req, res, _next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ success: false, message: 'Internal server error' });
});

// ─── Start ───────────────────────────────────────────────────
app.listen(PORT, () => {
  console.log('');
  console.log('  🏥  HOSPITAL MANAGEMENT SYSTEM — Node.js REST API');
  console.log('  ────────────────────────────────────────────────────');
  console.log(`  🚀  Server      →  http://localhost:${PORT}`);
  console.log(`  📋  Patients    →  http://localhost:${PORT}/api/patients`);
  console.log(`  👨‍⚕️  Doctors     →  http://localhost:${PORT}/api/doctors`);
  console.log(`  📅  Appts       →  http://localhost:${PORT}/api/appointments`);
  console.log(`  💚  Health      →  http://localhost:${PORT}/api/health`);
  console.log('');
  console.log('  Structure: Routes → Controllers → Models → DB');
  console.log('');
});
