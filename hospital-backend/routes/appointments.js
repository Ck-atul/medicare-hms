// routes/appointments.js — URL definitions only

const express = require('express');
const router  = express.Router();
const {
  getAllAppointments,
  getAppointmentById,
  bookAppointment,
  updateAppointmentStatus,
  cancelAppointment,
} = require('../controllers/appointmentController');

router.get('/',              getAllAppointments);       // GET    /api/appointments
router.get('/:id',           getAppointmentById);      // GET    /api/appointments/:id
router.post('/',             bookAppointment);          // POST   /api/appointments
router.patch('/:id/status',  updateAppointmentStatus); // PATCH  /api/appointments/:id/status
router.delete('/:id',        cancelAppointment);        // DELETE /api/appointments/:id

module.exports = router;
