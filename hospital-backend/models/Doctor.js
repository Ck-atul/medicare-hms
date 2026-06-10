// models/Doctor.js
// Mirrors Java's Doctor.java — pure DB operations, no HTTP knowledge

const db = require('../db');

const Doctor = {

  // Equivalent to: doctor.viewDoctors()
  findAll: async () => {
    const [rows] = await db.query(
      'SELECT * FROM doctors ORDER BY id ASC'
    );
    return rows;
  },

  // Equivalent to: doctor.getDoctorById(id)
  findById: async (id) => {
    const [rows] = await db.query(
      'SELECT * FROM doctors WHERE id = ?',
      [id]
    );
    return rows[0] ?? null;
  },

  // Equivalent to: HospitalManagementSystem.checkDoctorAvailability()
  // Returns true if no appointment exists for this doctor on this date
  isAvailableOn: async (doctorId, date) => {
    const [rows] = await db.query(
      'SELECT COUNT(*) AS cnt FROM appointments WHERE doctor_id = ? AND appointment_date = ?',
      [doctorId, date]
    );
    return rows[0].cnt === 0;
  },

};

module.exports = Doctor;
