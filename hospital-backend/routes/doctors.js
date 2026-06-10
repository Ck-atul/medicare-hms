// routes/doctors.js — URL definitions only

const express = require('express');
const router  = express.Router();
const {
  getAllDoctors,
  getDoctorById,
  checkAvailability,
} = require('../controllers/doctorController');

router.get('/',                    getAllDoctors);    // GET /api/doctors
router.get('/:id',                 getDoctorById);   // GET /api/doctors/:id
router.get('/:id/availability',    checkAvailability); // GET /api/doctors/:id/availability?date=

module.exports = router;
