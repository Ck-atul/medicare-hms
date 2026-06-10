-- ============================================================
--  Hospital Management System — Full Seed Data
--  Run: mysql -u root -p hospital < seed.sql
-- ============================================================

USE hospital;

-- Clear existing data (order matters due to FK constraints)
SET FOREIGN_KEY_CHECKS = 0;
TRUNCATE TABLE appointments;
TRUNCATE TABLE patients;
TRUNCATE TABLE doctors;
SET FOREIGN_KEY_CHECKS = 1;

-- ─────────────────────────────────────────────────────────────
--  DOCTORS  (20 doctors, 10 specializations)
-- ─────────────────────────────────────────────────────────────
INSERT INTO doctors (id, name, specialization) VALUES
(1,  'Dr. Atul Dubey',        'Cardiology'),
(2,  'Dr. Priya Sharma',      'Neurology'),
(3,  'Dr. Rahul Verma',       'Orthopedics'),
(4,  'Dr. Anjali Gupta',      'Pediatrics'),
(5,  'Dr. Suresh Nair',       'Dermatology'),
(6,  'Dr. Meena Joshi',       'Cardiology'),
(7,  'Dr. Vikram Singh',      'Neurology'),
(8,  'Dr. Pooja Mehta',       'Gynecology'),
(9,  'Dr. Arjun Rao',         'Orthopedics'),
(10, 'Dr. Kavita Iyer',       'Ophthalmology'),
(11, 'Dr. Sameer Khanna',     'Psychiatry'),
(12, 'Dr. Divya Pillai',      'Oncology'),
(13, 'Dr. Rohit Tiwari',      'Urology'),
(14, 'Dr. Sneha Desai',       'Endocrinology'),
(15, 'Dr. Manish Agarwal',    'Pulmonology'),
(16, 'Dr. Rekha Bhat',        'Nephrology'),
(17, 'Dr. Nitin Srivastava',  'Gastroenterology'),
(18, 'Dr. Payal Choudhary',   'Dermatology'),
(19, 'Dr. Aakash Malhotra',   'ENT'),
(20, 'Dr. Sunita Reddy',      'Pediatrics');

-- ─────────────────────────────────────────────────────────────
--  PATIENTS  (50 patients)
-- ─────────────────────────────────────────────────────────────
INSERT INTO patients (id, name, age, gender) VALUES
(1,  'Ramesh Kumar',         35, 'Male'),
(2,  'Sita Devi',            28, 'Female'),
(3,  'Arjun Singh',          52, 'Male'),
(4,  'Meena Patel',          42, 'Female'),
(5,  'Suresh Yadav',         61, 'Male'),
(6,  'Priya Tiwari',         33, 'Female'),
(7,  'Rohit Sharma',         47, 'Male'),
(8,  'Anita Verma',          29, 'Female'),
(9,  'Deepak Mishra',        55, 'Male'),
(10, 'Kavya Nair',           22, 'Female'),
(11, 'Vijay Gupta',          68, 'Male'),
(12, 'Sunita Joshi',         45, 'Female'),
(13, 'Manoj Rao',            38, 'Male'),
(14, 'Ritu Singh',           31, 'Female'),
(15, 'Anil Khanna',          73, 'Male'),
(16, 'Pooja Mehta',          26, 'Female'),
(17, 'Sanjay Iyer',          49, 'Male'),
(18, 'Rekha Desai',          57, 'Female'),
(19, 'Nitin Agarwal',        44, 'Male'),
(20, 'Divya Pillai',         19, 'Female'),
(21, 'Rajan Bhat',           62, 'Male'),
(22, 'Neha Malhotra',        37, 'Female'),
(23, 'Pankaj Reddy',         41, 'Male'),
(24, 'Geeta Choudhary',      53, 'Female'),
(25, 'Rajesh Pandey',        66, 'Male'),
(26, 'Lakshmi Srivastava',   34, 'Female'),
(27, 'Mukesh Thakur',        78, 'Male'),
(28, 'Shobha Dubey',         48, 'Female'),
(29, 'Harish Bansal',        59, 'Male'),
(30, 'Usha Saxena',          23, 'Female'),
(31, 'Govind Prasad',        71, 'Male'),
(32, 'Kamla Tripathi',       40, 'Female'),
(33, 'Santosh Shukla',       55, 'Male'),
(34, 'Nirmala Das',          32, 'Female'),
(35, 'Dheeraj Kapoor',       46, 'Male'),
(36, 'Asha Rane',            63, 'Female'),
(37, 'Balram Sinha',         27, 'Male'),
(38, 'Sarojini Kulkarni',    58, 'Female'),
(39, 'Chandan Misra',        39, 'Male'),
(40, 'Veena Bhatt',          50, 'Female'),
(41, 'Prakash Jain',         67, 'Male'),
(42, 'Mamta Chauhan',        24, 'Female'),
(43, 'Sunil Bajaj',          43, 'Male'),
(44, 'Radha Goswami',        36, 'Female'),
(45, 'Hemant Lal',           74, 'Male'),
(46, 'Sarla Pandya',         29, 'Female'),
(47, 'Yashpal Arora',        51, 'Male'),
(48, 'Pushpa Dube',          61, 'Female'),
(49, 'Kishore Naik',         18, 'Male'),
(50, 'Champa Rawat',         44, 'Female');

-- ─────────────────────────────────────────────────────────────
--  APPOINTMENTS  (70 appointments)
--  Mix of past (Confirmed), recent (Confirmed/Pending), future (Pending)
-- ─────────────────────────────────────────────────────────────
INSERT INTO appointments (petient_id, doctor_id, appointment_date, status) VALUES

-- ── Past appointments (Confirmed) ─────────────────────────────
(1,  1,  '2025-05-01', 'Confirmed'),
(2,  3,  '2025-05-03', 'Confirmed'),
(3,  2,  '2025-05-05', 'Confirmed'),
(4,  5,  '2025-05-07', 'Confirmed'),
(5,  4,  '2025-05-08', 'Confirmed'),
(6,  6,  '2025-05-10', 'Confirmed'),
(7,  7,  '2025-05-12', 'Confirmed'),
(8,  8,  '2025-05-14', 'Confirmed'),
(9,  9,  '2025-05-15', 'Confirmed'),
(10, 10, '2025-05-17', 'Confirmed'),
(11, 11, '2025-05-19', 'Confirmed'),
(12, 12, '2025-05-20', 'Confirmed'),
(13, 13, '2025-05-22', 'Confirmed'),
(14, 14, '2025-05-24', 'Confirmed'),
(15, 15, '2025-05-26', 'Confirmed'),
(16, 16, '2025-05-28', 'Confirmed'),
(17, 17, '2025-05-30', 'Confirmed'),
(18, 18, '2025-06-01', 'Confirmed'),
(19, 19, '2025-06-02', 'Confirmed'),
(20, 20, '2025-06-04', 'Confirmed'),
(21, 1,  '2025-06-05', 'Confirmed'),
(22, 2,  '2025-06-06', 'Confirmed'),
(23, 3,  '2025-06-07', 'Confirmed'),
(24, 4,  '2025-06-08', 'Confirmed'),
(25, 5,  '2025-06-09', 'Confirmed'),
(26, 6,  '2025-06-10', 'Confirmed'),
(27, 7,  '2025-06-11', 'Confirmed'),
(28, 8,  '2025-06-12', 'Confirmed'),
(29, 9,  '2026-01-10', 'Confirmed'),
(30, 10, '2026-01-15', 'Confirmed'),
(31, 11, '2026-02-01', 'Confirmed'),
(32, 12, '2026-02-14', 'Confirmed'),
(33, 13, '2026-03-05', 'Confirmed'),
(34, 14, '2026-03-20', 'Confirmed'),
(35, 15, '2026-04-01', 'Confirmed'),
(36, 16, '2026-04-10', 'Confirmed'),
(37, 17, '2026-04-22', 'Confirmed'),
(38, 18, '2026-05-03', 'Confirmed'),
(39, 19, '2026-05-15', 'Confirmed'),
(40, 20, '2026-05-28', 'Confirmed'),

-- ── Recent appointments (mix of Confirmed/Pending) ─────────────
(41, 1,  '2026-06-01', 'Confirmed'),
(42, 3,  '2026-06-02', 'Confirmed'),
(43, 5,  '2026-06-03', 'Pending'),
(44, 7,  '2026-06-04', 'Confirmed'),
(45, 9,  '2026-06-05', 'Pending'),
(46, 11, '2026-06-06', 'Confirmed'),
(47, 13, '2026-06-07', 'Pending'),
(48, 2,  '2026-06-08', 'Confirmed'),
(49, 4,  '2026-06-09', 'Pending'),
(50, 6,  '2026-06-10', 'Pending'),

-- ── Upcoming appointments (Pending) ───────────────────────────
(1,  2,  '2026-06-15', 'Pending'),
(3,  4,  '2026-06-16', 'Pending'),
(5,  6,  '2026-06-17', 'Pending'),
(7,  8,  '2026-06-18', 'Pending'),
(9,  10, '2026-06-19', 'Pending'),
(11, 12, '2026-06-20', 'Pending'),
(13, 14, '2026-06-21', 'Pending'),
(15, 16, '2026-06-22', 'Pending'),
(17, 18, '2026-06-23', 'Pending'),
(19, 20, '2026-06-24', 'Pending'),
(21, 1,  '2026-06-25', 'Pending'),
(23, 3,  '2026-06-26', 'Pending'),
(25, 5,  '2026-06-27', 'Pending'),
(27, 7,  '2026-06-28', 'Pending'),
(29, 9,  '2026-06-29', 'Pending'),
(31, 11, '2026-06-30', 'Pending'),
(33, 13, '2026-07-01', 'Pending'),
(35, 15, '2026-07-02', 'Pending'),
(37, 17, '2026-07-03', 'Pending'),
(39, 19, '2026-07-04', 'Pending');

-- Verify counts
SELECT 'Doctors'      AS entity, COUNT(*) AS total FROM doctors      UNION ALL
SELECT 'Patients'     AS entity, COUNT(*) AS total FROM patients      UNION ALL
SELECT 'Appointments' AS entity, COUNT(*) AS total FROM appointments;
