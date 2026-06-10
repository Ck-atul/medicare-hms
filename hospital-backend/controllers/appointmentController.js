// controllers/appointmentController.js
// Business logic layer for appointments.
// The core booking flow directly mirrors Java's bookAppointments() method
// from HospitalManagementSystem.java (case 4):
//   Step 1 → patient.getPatientById()   → Patient.findById()
//   Step 2 → doctor.getDoctorById()     → Doctor.findById()
//   Step 3 → checkDoctorAvailability()  → Doctor.isAvailableOn()
//   Step 4 → INSERT INTO appointments   → Appointment.create()

const Appointment = require('../models/Appointment');
const Patient     = require('../models/Patient');
const Doctor      = require('../models/Doctor');

const VALID_STATUSES = ['Pending', 'Confirmed', 'Cancelled'];

// ─────────────────────────────────────────────────────────────
// GET /api/appointments
// ─────────────────────────────────────────────────────────────
const getAllAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.findAll();
    res.json({ success: true, count: appointments.length, data: appointments });
  } catch (err) {
    console.error('[appointmentController.getAllAppointments]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch appointments' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/appointments/:id
// ─────────────────────────────────────────────────────────────
const getAppointmentById = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }
    res.json({ success: true, data: appointment });
  } catch (err) {
    console.error('[appointmentController.getAppointmentById]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch appointment' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/appointments
// Equivalent to Java: bookAppointments() — full validation chain preserved
// Body: { patientId, doctorId, date }
// ─────────────────────────────────────────────────────────────
const bookAppointment = async (req, res) => {
  const { patientId, doctorId, date } = req.body;

  // ── Input validation ──────────────────────────────────────
  const errors = {};
  if (!patientId) errors.patientId = 'patientId is required';
  if (!doctorId)  errors.doctorId  = 'doctorId is required';
  if (!date)      errors.date      = 'appointment date is required';
  if (date && !/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    errors.date = 'Date must be in YYYY-MM-DD format';
  }
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  try {
    // ── Step 1: Verify patient exists ─────────────────────────
    // Mirrors Java: patient.getPatientById(patientId)
    const patient = await Patient.findById(patientId);
    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Either doctor or patient doesn't exist!!!",
      });
    }

    // ── Step 2: Verify doctor exists ──────────────────────────
    // Mirrors Java: doctor.getDoctorById(doctorId)
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Either doctor or patient doesn't exist!!!",
      });
    }

    // ── Step 3: Check doctor availability ────────────────────
    // Mirrors Java: checkDoctorAvailability(doctorId, appointmentDate, connection)
    const available = await Doctor.isAvailableOn(doctorId, date);
    if (!available) {
      return res.status(409).json({
        success: false,
        message: 'Doctor not available on this date!!',
      });
    }

    // ── Step 4: Book the appointment ──────────────────────────
    // Mirrors Java: INSERT INTO appointments(petient_id, doctor_id, appointment_date)
    const insertId = await Appointment.create({ patientId, doctorId, date });
    const newAppointment = await Appointment.findById(insertId);

    res.status(201).json({
      success: true,
      message: 'Appointment Booked!',
      data: newAppointment,
    });
  } catch (err) {
    console.error('[appointmentController.bookAppointment]', err.message);
    res.status(500).json({ success: false, message: 'Failed to Book Appointment' });
  }
};

// ─────────────────────────────────────────────────────────────
// PATCH /api/appointments/:id/status
// Body: { status: 'Pending' | 'Confirmed' | 'Cancelled' }
// ─────────────────────────────────────────────────────────────
const updateAppointmentStatus = async (req, res) => {
  const { status } = req.body;

  if (!status || !VALID_STATUSES.includes(status)) {
    return res.status(400).json({
      success: false,
      message: `Status must be one of: ${VALID_STATUSES.join(', ')}`,
    });
  }

  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    await Appointment.updateStatus(req.params.id, status);
    res.json({
      success: true,
      message: `Appointment status updated to ${status}`,
    });
  } catch (err) {
    console.error('[appointmentController.updateAppointmentStatus]', err.message);
    res.status(500).json({ success: false, message: 'Failed to update appointment status' });
  }
};

// ─────────────────────────────────────────────────────────────
// DELETE /api/appointments/:id
// ─────────────────────────────────────────────────────────────
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);
    if (!appointment) {
      return res.status(404).json({ success: false, message: 'Appointment not found' });
    }

    await Appointment.deleteById(req.params.id);
    res.json({ success: true, message: 'Appointment cancelled successfully' });
  } catch (err) {
    console.error('[appointmentController.cancelAppointment]', err.message);
    res.status(500).json({ success: false, message: 'Failed to cancel appointment' });
  }
};

module.exports = {
  getAllAppointments,
  getAppointmentById,
  bookAppointment,
  updateAppointmentStatus,
  cancelAppointment,
};
