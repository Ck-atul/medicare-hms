-- =====================================================
-- Hospital Management System — Full Database Schema
-- Run this in MySQL to set up or update your database
-- =====================================================

CREATE DATABASE IF NOT EXISTS hospital;
USE hospital;

-- ─── Patients ────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS patients (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    name   VARCHAR(100) NOT NULL,
    age    INT          NOT NULL,
    gender VARCHAR(10)  NOT NULL
);

-- ─── Doctors ─────────────────────────────────────────────────
CREATE TABLE IF NOT EXISTS doctors (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL
);

-- ─── Appointments ────────────────────────────────────────────
-- Note: keeping original column name "petient_id" (typo in Java) for compatibility
CREATE TABLE IF NOT EXISTS appointments (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    petient_id       INT         NOT NULL,
    doctor_id        INT         NOT NULL,
    appointment_date DATE        NOT NULL,
    status           VARCHAR(20) NOT NULL DEFAULT 'Pending',
    FOREIGN KEY (petient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE CASCADE
);

-- ─── Add status column if upgrading from old schema ──────────
-- (Run this only if the appointments table already exists without the status column)
-- ALTER TABLE appointments ADD COLUMN status VARCHAR(20) NOT NULL DEFAULT 'Pending';

-- ─── Sample Doctors (from readme.md) ─────────────────────────
INSERT IGNORE INTO doctors (id, name, specialization) VALUES
(1, 'Dr. Atul Dubey',   'Cardiology'),
(2, 'Dr. Priya Sharma', 'Neurology'),
(3, 'Dr. Rahul Verma',  'Orthopedics'),
(4, 'Dr. Anjali Gupta', 'Pediatrics'),
(5, 'Dr. Suresh Nair',  'Dermatology');
