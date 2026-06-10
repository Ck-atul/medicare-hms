// src/api.js — Centralized API service
// All fetch calls to the Node.js backend

const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

// Generic fetch helper with error handling
async function request(endpoint, options = {}) {
  const res = await fetch(`${BASE_URL}${endpoint}`, {
    headers: { 'Content-Type': 'application/json', ...options.headers },
    ...options,
  });

  const data = await res.json();
  if (!res.ok) {
    // Throw a proper error with the server message
    throw new Error(data.message || `HTTP ${res.status}`);
  }
  return data;
}

// ─── Patients ─────────────────────────────────────────────
export const patientsAPI = {
  getAll:   ()       => request('/patients'),
  getById:  (id)     => request(`/patients/${id}`),
  create:   (body)   => request('/patients',    { method: 'POST',   body: JSON.stringify(body) }),
  delete:   (id)     => request(`/patients/${id}`, { method: 'DELETE' }),
};

// ─── Doctors ──────────────────────────────────────────────
export const doctorsAPI = {
  getAll:         ()           => request('/doctors'),
  getById:        (id)         => request(`/doctors/${id}`),
  checkAvailability: (id, date) => request(`/doctors/${id}/availability?date=${date}`),
};

// ─── Appointments ─────────────────────────────────────────
export const appointmentsAPI = {
  getAll:       ()       => request('/appointments'),
  getById:      (id)     => request(`/appointments/${id}`),
  create:       (body)   => request('/appointments',          { method: 'POST',   body: JSON.stringify(body) }),
  updateStatus: (id, status) => request(`/appointments/${id}/status`, { method: 'PATCH',  body: JSON.stringify({ status }) }),
  delete:       (id)     => request(`/appointments/${id}`,   { method: 'DELETE' }),
};

// ─── Health ───────────────────────────────────────────────
export const healthAPI = {
  check: () => request('/health'),
};
