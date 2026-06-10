<div align="center">

<img src="https://img.shields.io/badge/MediCare-HMS-6366f1?style=for-the-badge&logo=heart&logoColor=white" alt="MediCare HMS" />

# 🏥 MediCare — Hospital Management System

**A modern, full-stack Hospital Management System built with React, Node.js, Express, and MySQL.**  
Manage patients, doctors, and appointments through a beautiful dark-themed web interface backed by a clean REST API.

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=black)](https://react.dev)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev)
[![Node.js](https://img.shields.io/badge/Node.js-Express-339933?style=flat-square&logo=node.js&logoColor=white)](https://nodejs.org)
[![MySQL](https://img.shields.io/badge/MySQL-8-4479A1?style=flat-square&logo=mysql&logoColor=white)](https://mysql.com)
[![License](https://img.shields.io/badge/License-MIT-10b981?style=flat-square)](LICENSE)

</div>

---

## 📋 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [Database Schema](#-database-schema)
- [API Reference](#-api-reference)
- [Getting Started](#-getting-started)
- [Seed Data](#-seed-data)
- [Author](#-author)

---

## 🌟 Overview

MediCare HMS started as a **Java console application** with MySQL/JDBC and has been fully rebuilt as a **modern full-stack web application**. The backend follows a clean **MVC architecture** (Models → Controllers → Routes), and the frontend delivers a premium, responsive UI with real-time data from the API.

> Originally: Java + JDBC console app  
> Now: React 19 + Node.js + Express REST API + MySQL

---

## ✨ Features

| Module | Features |
|---|---|
| 🏠 **Dashboard** | Live stats (patients, doctors, appointments, today's count), recent appointments, specialist overview, quick-action buttons |
| 🧑‍🤝‍🧑 **Patients** | View all patients, search by name/gender, add new patient (with validation), delete patient |
| 👨‍⚕️ **Doctors** | Card-grid view, search, filter by specialization, color-coded by department |
| 📅 **Appointments** | Book appointments with availability check, view all, search, cancel, status tracking |
| 🔔 **Notifications** | Toast alerts for every action (success / error / info) |
| 💚 **Health Check** | Live DB connection indicator in the top bar |

---

## 🛠 Tech Stack

### Frontend
| Technology | Version | Purpose |
|---|---|---|
| **React** | 19 | UI framework |
| **Vite** | 8 | Build tool & dev server |
| **Vanilla CSS** | — | Styling (no Tailwind, no UI library) |
| **Google Fonts** | Inter + Plus Jakarta Sans | Typography |

### Backend
| Technology | Version | Purpose |
|---|---|---|
| **Node.js** | 18+ | Runtime |
| **Express** | 4.19 | HTTP server & routing |
| **mysql2** | 3.9 | MySQL driver (promise-based) |
| **dotenv** | 16 | Environment config |
| **cors** | 2.8 | Cross-origin requests |
| **nodemon** | 3.1 | Dev auto-reload |

### Database
| Technology | Purpose |
|---|---|
| **MySQL 8** | Relational database |

---

## 🏗 Architecture

```
React Frontend  ──(fetch)──▶  Express REST API  ──(mysql2)──▶  MySQL
     ↕                              ↕
  src/api.js              Routes → Controllers → Models
```

### Backend MVC Layers

```
Request
  │
  ▼
routes/          ← URL definitions only (maps path → controller function)
  │
  ▼
controllers/     ← Business logic, validation, req/res handling
  │
  ▼
models/          ← Pure DB query functions (no HTTP knowledge)
  │
  ▼
db.js            ← MySQL2 connection pool
```

---

## 📁 Project Structure

```
Hospital/
├── hospital-backend/
│   ├── server.js                   # Express entry point
│   ├── db.js                       # MySQL2 connection pool
│   ├── .env                        # DB credentials (not committed)
│   ├── seed.sql                    # 20 doctors, 50 patients, 70 appointments
│   ├── schema.sql                  # Table definitions
│   │
│   ├── models/
│   │   ├── Patient.js              # findAll, findById, create, deleteById
│   │   ├── Doctor.js               # findAll, findById, isAvailableOn
│   │   └── Appointment.js          # findAll, findById, create, updateStatus, deleteById
│   │
│   ├── controllers/
│   │   ├── patientController.js    # Validation + Patient model calls
│   │   ├── doctorController.js     # Validation + Doctor model calls
│   │   └── appointmentController.js # 4-step booking chain
│   │
│   ├── routes/
│   │   ├── patients.js             # /api/patients
│   │   ├── doctors.js              # /api/doctors
│   │   └── appointments.js         # /api/appointments
│   │
│   └── scripts/
│       ├── seed.js                 # npm run seed
│       └── schema.js               # npm run schema
│
└── hospital-frontend/
    ├── index.html
    └── src/
        ├── main.jsx                # React entry point
        ├── App.jsx                 # Root component + state management
        ├── App.css                 # Shared component styles
        ├── index.css               # Global design tokens
        ├── api.js                  # Centralized API service layer
        └── components/
            ├── Sidebar.jsx/.css    # Navigation sidebar
            ├── Dashboard.jsx/.css  # Stats + overview page
            ├── Patients.jsx/.css   # Patient management page
            ├── Doctors.jsx/.css    # Doctor cards page
            └── Appointments.jsx/.css # Booking & appointments page
```

---

## 🗄 Database Schema

```sql
CREATE TABLE patients (
    id     INT AUTO_INCREMENT PRIMARY KEY,
    name   VARCHAR(100) NOT NULL,
    age    INT          NOT NULL,
    gender VARCHAR(10)  NOT NULL
);

CREATE TABLE doctors (
    id             INT AUTO_INCREMENT PRIMARY KEY,
    name           VARCHAR(100) NOT NULL,
    specialization VARCHAR(100) NOT NULL
);

CREATE TABLE appointments (
    id               INT AUTO_INCREMENT PRIMARY KEY,
    petient_id       INT         NOT NULL,   -- FK → patients.id
    doctor_id        INT         NOT NULL,   -- FK → doctors.id
    appointment_date DATE        NOT NULL,
    status           VARCHAR(20) NOT NULL DEFAULT 'Pending',
    FOREIGN KEY (petient_id) REFERENCES patients(id) ON DELETE CASCADE,
    FOREIGN KEY (doctor_id)  REFERENCES doctors(id)  ON DELETE CASCADE
);
```

> **Note:** `petient_id` is an intentional spelling preservation from the original Java schema for compatibility.

---

## 📡 API Reference

### Base URL: `http://localhost:5000/api`

#### 🧑‍🤝‍🧑 Patients

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `GET` | `/patients` | Get all patients | — |
| `GET` | `/patients/:id` | Get patient by ID | — |
| `POST` | `/patients` | Add new patient | `{ name, age, gender }` |
| `DELETE` | `/patients/:id` | Delete patient | — |

#### 👨‍⚕️ Doctors

| Method | Endpoint | Description | Params |
|---|---|---|---|
| `GET` | `/doctors` | Get all doctors | — |
| `GET` | `/doctors/:id` | Get doctor by ID | — |
| `GET` | `/doctors/:id/availability` | Check availability | `?date=YYYY-MM-DD` |

#### 📅 Appointments

| Method | Endpoint | Description | Body |
|---|---|---|---|
| `GET` | `/appointments` | Get all appointments (joined) | — |
| `GET` | `/appointments/:id` | Get appointment by ID | — |
| `POST` | `/appointments` | Book appointment | `{ patientId, doctorId, date }` |
| `PATCH` | `/appointments/:id/status` | Update status | `{ status }` |
| `DELETE` | `/appointments/:id` | Cancel appointment | — |

#### 💚 Health

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/health` | Check server + DB status |

#### Appointment Booking — Validation Chain

The `POST /appointments` endpoint mirrors the original Java `bookAppointments()` logic exactly:

```
1. Validate input fields
2. Check patient exists       → 404 if not
3. Check doctor exists        → 404 if not
4. Check doctor availability  → 409 if booked on that date
5. INSERT appointment         → 201 Created
```

---

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18 or higher
- **MySQL** 8.x running locally
- **npm** v9 or higher

---

### 1. Clone the repository

```bash
git clone https://github.com/mratul12/HospitalManagement.git
cd HospitalManagement
```

---

### 2. Set up the database

```sql
-- In MySQL shell:
CREATE DATABASE hospital;
```

Then run the schema:

```bash
cd hospital-backend
npm run schema
```

---

### 3. Configure environment

```bash
cd hospital-backend
# Edit .env with your credentials:
```

```env
DB_HOST=localhost
DB_PORT=3306
DB_NAME=hospital
DB_USER=root
DB_PASSWORD=your_password_here

PORT=5000
NODE_ENV=development
```

---

### 4. Install dependencies

```bash
# Backend
cd hospital-backend
npm install

# Frontend
cd ../hospital-frontend
npm install
```

---

### 5. Seed the database

```bash
cd hospital-backend
npm run seed
```

This inserts:
- **20 doctors** across 10 specializations
- **50 patients** with varied ages and genders
- **70 appointments** spanning past, present, and future dates

---

### 6. Start both servers

**Terminal 1 — Backend** (port 5000):
```bash
cd hospital-backend
npm run dev
```

**Terminal 2 — Frontend** (port 5173):
```bash
cd hospital-frontend
npm run dev
```

Open **http://localhost:5173** in your browser. 🎉

---

## 🌱 Seed Data

The seed includes realistic data across all entities:

| Entity | Count | Details |
|---|---|---|
| Doctors | 20 | Cardiology, Neurology, Orthopedics, Pediatrics, Dermatology, Gynecology, Ophthalmology, Psychiatry, Oncology, ENT, and more |
| Patients | 50 | Ages 18–78, Male/Female, authentic Indian names |
| Appointments | 70 | 40 past (Confirmed), 10 recent (mixed), 20 upcoming (Pending) |

Re-seed at any time:
```bash
cd hospital-backend
npm run seed   # clears and re-inserts all data
```

---

## 👨‍💻 Author

**Atul Dubey**  
GitHub: [@mratul12](https://github.com/mratul12)

---

## 📄 License

This project is open-source and available under the [MIT License](LICENSE).

---

<div align="center">

Made with ❤️ — from Java console to full-stack web in one shot.

</div>
