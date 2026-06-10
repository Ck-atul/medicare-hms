// controllers/patientController.js
// Business logic layer — validates input, calls the Patient model,
// and builds HTTP responses.  Mirrors what Java's console switch-case
// did for cases 1 (Add Patient) and 2 (View Patients).

const Patient = require('../models/Patient');

// ─────────────────────────────────────────────────────────────
// GET /api/patients
// ─────────────────────────────────────────────────────────────
const getAllPatients = async (req, res) => {
  try {
    const patients = await Patient.findAll();
    res.json({ success: true, count: patients.length, data: patients });
  } catch (err) {
    console.error('[patientController.getAllPatients]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch patients' });
  }
};

// ─────────────────────────────────────────────────────────────
// GET /api/patients/:id
// ─────────────────────────────────────────────────────────────
const getPatientById = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }
    res.json({ success: true, data: patient });
  } catch (err) {
    console.error('[patientController.getPatientById]', err.message);
    res.status(500).json({ success: false, message: 'Failed to fetch patient' });
  }
};

// ─────────────────────────────────────────────────────────────
// POST /api/patients
// Equivalent to Java: patient.addPatient()
// ─────────────────────────────────────────────────────────────
const createPatient = async (req, res) => {
  const { name, age, gender } = req.body;

  // ── Validation (mirrors Java console prompts) ─────────────
  const errors = {};
  if (!name || typeof name !== 'string' || name.trim() === '') {
    errors.name = 'Patient name is required';
  }
  if (!age || isNaN(age) || Number(age) < 1 || Number(age) > 130) {
    errors.age = 'Valid age between 1 and 130 is required';
  }
  if (!gender || !['Male', 'Female', 'Other'].includes(gender)) {
    errors.gender = 'Gender must be Male, Female, or Other';
  }
  if (Object.keys(errors).length > 0) {
    return res.status(400).json({ success: false, message: 'Validation failed', errors });
  }

  try {
    const insertId = await Patient.create({ name, age, gender });
    const newPatient = await Patient.findById(insertId);
    res.status(201).json({
      success: true,
      message: 'Patient Added Successfully!!',
      data: newPatient,
    });
  } catch (err) {
    console.error('[patientController.createPatient]', err.message);
    res.status(500).json({ success: false, message: 'Failed to add Patient!!' });
  }
};

// ─────────────────────────────────────────────────────────────
// DELETE /api/patients/:id
// ─────────────────────────────────────────────────────────────
const deletePatient = async (req, res) => {
  try {
    const patient = await Patient.findById(req.params.id);
    if (!patient) {
      return res.status(404).json({ success: false, message: 'Patient not found' });
    }

    await Patient.deleteById(req.params.id);
    res.json({ success: true, message: 'Patient removed successfully' });
  } catch (err) {
    console.error('[patientController.deletePatient]', err.message);
    res.status(500).json({ success: false, message: 'Failed to delete patient' });
  }
};

module.exports = { getAllPatients, getPatientById, createPatient, deletePatient };
