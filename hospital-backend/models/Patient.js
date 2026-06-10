// models/Patient.js
// Mirrors Java's patient.java — pure DB operations, no HTTP knowledge

const db = require('../db');

const Patient = {

  // Equivalent to: patient.viewPatients()
  findAll: async () => {
    const [rows] = await db.query(
      'SELECT * FROM patients ORDER BY id ASC'
    );
    return rows;
  },

  // Equivalent to: patient.getPatientById(id)
  findById: async (id) => {
    const [rows] = await db.query(
      'SELECT * FROM patients WHERE id = ?',
      [id]
    );
    return rows[0] ?? null;
  },

  // Equivalent to: patient.addPatient()
  create: async ({ name, age, gender }) => {
    const [result] = await db.query(
      'INSERT INTO patients (name, age, gender) VALUES (?, ?, ?)',
      [name.trim(), parseInt(age), gender]
    );
    return result.insertId;
  },

  // Delete (new — needed for React UI)
  deleteById: async (id) => {
    const [result] = await db.query(
      'DELETE FROM patients WHERE id = ?',
      [id]
    );
    return result.affectedRows > 0;
  },

};

module.exports = Patient;
