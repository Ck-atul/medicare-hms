// models/Appointment.js
// Mirrors the appointment logic from HospitalManagementSystem.java — pure DB layer

const db = require('../db');

// Shared JOIN query to get appointments with patient + doctor names
// DATE_FORMAT ensures date is returned as plain "YYYY-MM-DD" string,
// not a JS Date object like "2026-06-10T00:00:00.000Z"
const APPOINTMENT_WITH_DETAILS = `
  SELECT
    a.id,
    a.petient_id                                    AS patientId,
    a.doctor_id                                     AS doctorId,
    DATE_FORMAT(a.appointment_date, '%Y-%m-%d')     AS date,
    a.status,
    p.name                                          AS patientName,
    p.age                                           AS patientAge,
    p.gender                                        AS patientGender,
    d.name                                          AS doctorName,
    d.specialization
  FROM appointments a
  JOIN patients p ON a.petient_id = p.id
  JOIN doctors  d ON a.doctor_id  = d.id
`;

const Appointment = {

  // Get all appointments (joined)
  findAll: async () => {
    const [rows] = await db.query(
      `${APPOINTMENT_WITH_DETAILS} ORDER BY a.appointment_date DESC, a.id DESC`
    );
    return rows;
  },

  // Get single appointment (joined)
  findById: async (id) => {
    const [rows] = await db.query(
      `${APPOINTMENT_WITH_DETAILS} WHERE a.id = ?`,
      [id]
    );
    return rows[0] ?? null;
  },

  // Equivalent to: INSERT INTO appointments — Java's bookAppointments() DB step
  // Note: column name "petient_id" kept intentionally (original Java typo in schema)
  create: async ({ patientId, doctorId, date }) => {
    const [result] = await db.query(
      'INSERT INTO appointments (petient_id, doctor_id, appointment_date, status) VALUES (?, ?, ?, ?)',
      [patientId, doctorId, date, 'Pending']
    );
    return result.insertId;
  },

  // Update appointment status
  updateStatus: async (id, status) => {
    const [result] = await db.query(
      'UPDATE appointments SET status = ? WHERE id = ?',
      [status, id]
    );
    return result.affectedRows > 0;
  },

  // Cancel / delete appointment
  deleteById: async (id) => {
    const [result] = await db.query(
      'DELETE FROM appointments WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

};

module.exports = Appointment;
