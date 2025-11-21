import axios from 'axios';

// Create axios instances for different services
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

const authClient = axios.create({
  baseURL: process.env.REACT_APP_AUTH_BASE_URL || 'http://localhost:5000/auth',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('mediconnect_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('mediconnect_token');
      localStorage.removeItem('mediconnect_user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Auth API functions
export const authAPI = {
  login: (credentials) => authClient.post('/login', credentials),
  loginWith2FA: (data) => authClient.post('/login-2fa', data),
  register: (userData) => authClient.post('/register', userData),
  logout: () => authClient.post('/logout'),
  refreshToken: () => authClient.post('/refresh'),
  changePassword: (data) => authClient.put('/password', data),
  requestPasswordReset: (data) => authClient.post('/password-reset', data),
  resetPassword: (data) => authClient.put('/password-reset', data),
  getActiveSessions: () => authClient.get('/sessions'),
  terminateSession: (sessionId) => authClient.delete(`/sessions/${sessionId}`),
  terminateAllOtherSessions: () => authClient.delete('/sessions/others'),
  logSecurityEvent: (eventData) => authClient.post('/security-events', eventData),
  setAuthToken: (token) => {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
      authClient.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    } else {
      delete apiClient.defaults.headers.common['Authorization'];
      delete authClient.defaults.headers.common['Authorization'];
    }
  }
};

// User API functions
export const userAPI = {
  getProfile: () => apiClient.get('/users/profile'),
  updateProfile: (data) => apiClient.put('/users/profile', data),
  getDoctors: (params) => apiClient.get('/doctors', { params }),
  getDoctorById: (id) => apiClient.get(`/doctors/${id}`),
  getPatients: (params) => apiClient.get('/patients', { params }),
  getPatientById: (id) => apiClient.get(`/patients/${id}`),
  getPharmacies: (params) => apiClient.get('/pharmacies', { params }),
  getPharmacyById: (id) => apiClient.get(`/pharmacies/${id}`),
};

// Appointment API functions
export const appointmentAPI = {
  getAppointments: (params) => apiClient.get('/appointments', { params }),
  getAppointmentById: (id) => apiClient.get(`/appointments/${id}`),
  createAppointment: (data) => apiClient.post('/appointments', data),
  updateAppointment: (id, data) => apiClient.put(`/appointments/${id}`, data),
  cancelAppointment: (id) => apiClient.delete(`/appointments/${id}`),
  getAvailability: (doctorId, date) => apiClient.get(`/appointments/availability/${doctorId}`, { 
    params: { date } 
  }),
};

// Prescription API functions
export const prescriptionAPI = {
  getPrescriptions: (params) => apiClient.get('/prescriptions', { params }),
  getPrescriptionById: (id) => apiClient.get(`/prescriptions/${id}`),
  createPrescription: (data) => apiClient.post('/prescriptions', data),
  updatePrescription: (id, data) => apiClient.put(`/prescriptions/${id}`, data),
  validatePrescription: (code) => apiClient.post('/prescriptions/validate', { code }),
  getPatientPrescriptions: (patientId) => apiClient.get(`/prescriptions/patient/${patientId}`),
};

// Pharmacy API functions
export const pharmacyAPI = {
  getInventory: (params) => apiClient.get('/inventory', { params }),
  getMedicineById: (id) => apiClient.get(`/inventory/${id}`),
  addMedicine: (data) => apiClient.post('/inventory', data),
  updateMedicine: (id, data) => apiClient.put(`/inventory/${id}`, data),
  deleteMedicine: (id) => apiClient.delete(`/inventory/${id}`),
  getLowStockItems: () => apiClient.get('/inventory/low-stock'),
  updateStock: (id, quantity) => apiClient.patch(`/inventory/${id}/stock`, { quantity }),
};

// Report API functions
export const reportAPI = {
  getUserReport: (type, params) => apiClient.get(`/reports/${type}`, { params }),
  getSystemStats: () => apiClient.get('/reports/system-stats'),
  getAppointmentStats: () => apiClient.get('/reports/appointment-stats'),
  getPrescriptionStats: () => apiClient.get('/reports/prescription-stats'),
};

// Doctor API functions
export const doctorAPI = {
  getDashboardData: () => apiClient.get('/doctors/dashboard'),
  getProfile: () => apiClient.get('/doctors/profile'),
  updateProfile: (data) => apiClient.put('/doctors/profile', data),
  uploadAvatar: (formData) => apiClient.post('/doctors/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  getAvailability: (doctorId) => apiClient.get(`/doctors/${doctorId}/availability`),
  addAvailabilitySlot: (doctorId, data) => apiClient.post(`/doctors/${doctorId}/availability`, data),
  updateAvailabilitySlot: (doctorId, slotId, data) => apiClient.put(`/doctors/${doctorId}/availability/${slotId}`, data),
  deleteAvailabilitySlot: (doctorId, slotId) => apiClient.delete(`/doctors/${doctorId}/availability/${slotId}`),
  getFeeStructure: (doctorId) => apiClient.get(`/doctors/${doctorId}/fees`),
  addFeeStructure: (doctorId, data) => apiClient.post(`/doctors/${doctorId}/fees`, data),
  updateFeeStructure: (doctorId, feeId, data) => apiClient.put(`/doctors/${doctorId}/fees/${feeId}`, data),
  deleteFeeStructure: (doctorId, feeId) => apiClient.delete(`/doctors/${doctorId}/fees/${feeId}`),
  getAppointments: (params) => apiClient.get('/doctors/appointments', { params }),
  updateAppointmentStatus: (appointmentId, status) => apiClient.patch(`/doctors/appointments/${appointmentId}/status`, { status }),
  rescheduleAppointment: (appointmentId, newDateTime) => apiClient.patch(`/doctors/appointments/${appointmentId}/reschedule`, { newDateTime }),
  getRecentPatients: () => apiClient.get('/doctors/patients/recent'),
  getPrescriptionTemplates: () => apiClient.get('/doctors/prescriptions/templates'),
  createPrescription: (data) => apiClient.post('/doctors/prescriptions', data),
};

// Patient API functions
export const patientAPI = {
  getDashboardData: () => apiClient.get('/patients/dashboard'),
  getProfile: () => apiClient.get('/patients/profile'),
  updateProfile: (data) => apiClient.put('/patients/profile', data),
  uploadAvatar: (formData) => apiClient.post('/patients/avatar', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  updateHealthProfile: (data) => apiClient.put('/patients/health-profile', data),
  exportHealthData: (format = 'pdf') => apiClient.get(`/patients/export/${format}`, {
    responseType: 'blob'
  }),
  getDoctors: (params) => apiClient.get('/patients/doctors', { params }),
  bookAppointment: (data) => apiClient.post('/patients/appointments', data),
};

// Admin API functions
export const adminAPI = {
  getDashboardData: () => apiClient.get('/admin/dashboard'),
  getPendingUsers: (params) => apiClient.get('/admin/users/pending', { params }),
  approveUser: (userId, data) => apiClient.post(`/admin/users/${userId}/approve`, data),
  rejectUser: (userId, data) => apiClient.post(`/admin/users/${userId}/reject`, data),
  bulkUserAction: (userIds, action, data) => apiClient.post('/admin/users/bulk-action', { userIds, action, ...data }),
  exportUserApprovals: () => apiClient.get('/admin/users/export-approvals', { responseType: 'blob' }),
  getAvailableReports: () => apiClient.get('/admin/reports/available'),
  generateReport: (data) => apiClient.post('/admin/reports/generate', data),
  exportReport: (data) => apiClient.post('/admin/reports/export', data, { responseType: 'blob' }),
  scheduleReport: (data) => apiClient.post('/admin/reports/schedule', data),
  createBackup: () => apiClient.post('/admin/system/backup'),
  startMaintenance: () => apiClient.post('/admin/system/maintenance'),
  clearCache: () => apiClient.delete('/admin/system/cache'),
  checkUpdates: () => apiClient.get('/admin/system/updates'),
};

// Export the clients for direct use if needed
export { apiClient, authClient };