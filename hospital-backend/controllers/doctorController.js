// controllers/doctorController.js
// Business logic layer for doctors.
// Mirrors Java's Doctor.java methods + checkDoctorAvailability()
// from HospitalManagementSystem.java (case 3).

const Doctor = require('../models/Doctor');

// ─────────────────────────────────────────────────────────────
// GET /api/doctors
// Equivalent to Java: doctor.viewDoctors()
// ─────────────────────────────────────────────────────────────
const getAllDoctors = async (req, res) => {
  try {
    const doctors = await Doctor.findAll();
    res.json({ success: true, count: doctors.length, data: doctors });
  } catch (err) {
    console.error('[doctorController.getAllDoctors]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch doctors' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/doctors/:id
// Equivalent to Java: doctor.getDoctorById(id)
// ─────────────────────────────────────────────────────────────
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }
    res.json({ success: true, data: doctor });
  } catch (err) {
    console.error('[doctorController.getDoctorById]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch doctor' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/doctors/:id/availability?date=YYYY-MM-DD
// Equivalent to Java: checkDoctorAvailability(doctorId, date, connection)
// ─────────────────────────────────────────────────────────────
const checkAvailability = async (req, res) => {
  const { date } = req.query;

  // Validate query param
  if (!date) {
    return res.status(400).json({
      success: false,
      message: 'Query param "date" (YYYY-MM-DD) is required',
    });
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return res.status(400).json({
      success: false,
      message: 'Date must be in YYYY-MM-DD format',
    });
  }

  try {
    const doctor = await Doctor.findById(req.params.id);
    if (!doctor) {
      return res.status(404).json({ success: false, message: 'Doctor not found' });
    }

    // Mirrors Java: checkDoctorAvailability() — count == 0 means available
    const available = await Doctor.isAvailableOn(req.params.id, date);

    res.json({
      success: true,
      available,
      message: available
        ? `${doctor.name} is available on ${date}`
        : 'Doctor not available on this date!!',
    });
  } catch (err) {
    console.error('[doctorController.checkAvailability]', err.message);
    res.status(500).json({ success: false, message: 'Availability check failed' });
  }
};

module.exports = { getAllDoctors, getDoctorById, checkAvailability };
