// routes/patients.js — URL definitions only
// Each line: HTTP method + path → controller function

const express = require('express');
const router  = express.Router();
const {
  getAllPatients,
  getPatientById,
  createPatient,
  deletePatient,
} = require('../controllers/patientController');

router.get('/',     getAllPatients);   // GET  /api/patients
router.get('/:id',  getPatientById);  // GET  /api/patients/:id
router.post('/',    createPatient);   // POST /api/patients
router.delete('/:id', deletePatient); // DELETE /api/patients/:id

module.exports = router;
