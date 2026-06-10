// scripts/schema.js — Create/update tables before seeding
// Usage: npm run schema

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });
const mysql = require('mysql2/promise');

async function runSchema() {
  const conn = await mysql.createConnection({
    host:     process.env.DB_HOST     || 'localhost',
    port:     parseInt(process.env.DB_PORT) || 3306,
    database: process.env.DB_NAME     || 'hospital',
    user:     process.env.DB_USER     || 'root',
    password: process.env.DB_PASSWORD || '',
    multipleStatements: true,
  });

  console.log('✅  Connected to MySQL database:', process.env.DB_NAME);

  const statements = [
    // Patients
    `CREATE TABLE IF NOT EXISTS patients (
      id     INT AUTO_INCREMENT PRIMARY KEY,
      name   VARCHAR(100) NOT NULL,
      age    INT          NOT NULL,
      gender VARCHAR(10)  NOT NULL
    )`,
    // Doctors
    `CREATE TABLE IF NOT EXISTS doctors (
      id             INT AUTO_INCREMENT PRIMARY KEY,
      name           VARCHAR(100) NOT NULL,
      specialization VARCHAR(100) NOT NULL
    )`,
    // Appointments (with status column)
    `CREATE TABLE IF NOT EXISTS appointments (
      id               INT AUTO_INCREMENT PRIMARY KEY,
      petient_id       INT         NOT NULL,
      doctor_id        INT         NOT NULL,
      appointment_date DATE        NOT NULL,
      status           VARCHAR(20) NOT NULL DEFAULT 'Pending',
      FOREIGN KEY (petient_id) REFERENCES patients(id) ON DELETE CASCADE,
      FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE CASCADE
    )`,
    // Add status column if table exists but column is missing
    `ALTER TABLE appointments ADD COLUMN IF NOT EXISTS status VARCHAR(20) NOT NULL DEFAULT 'Pending'`,
  ];

  for (const sql of statements) {
    try {
      await conn.query(sql);
    } catch (err) {
      // ALTER TABLE ... ADD COLUMN IF NOT EXISTS is MySQL 8.0+
      // For older MySQL, ignore "Duplicate column name" errors
      if (!err.message.includes('Duplicate column')) {
        console.error('Schema error:', err.message);
      }
    }
  }

  console.log('✅  Schema is up to date!\n');
  await conn.end();
}

runSchema();
