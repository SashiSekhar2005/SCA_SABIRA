const rawApiUrl = (import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1')
  .trim()
  .replace(/\/+$/, '')
const API_BASE = rawApiUrl.endsWith('/api/v1')
  ? rawApiUrl
  : rawApiUrl.endsWith('/api')
    ? `${rawApiUrl}/v1`
    : `${rawApiUrl}/api/v1`
const API_ROOT = API_BASE.replace(/\/v1$/, '')

async function request(path, { method = 'GET', body, token, isFormData = false, timeoutMs } = {}) {
  const headers = {}
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  if (!isFormData && body !== undefined) {
    headers['Content-Type'] = 'application/json'
  }

  const controller = new AbortController()
  const effectiveTimeout = timeoutMs ?? (isFormData ? 90000 : 25000)
  const timer = setTimeout(() => controller.abort(), effectiveTimeout)

  let res
  try {
    res = await fetch(`${API_BASE}${path}`, {
      method,
      headers,
      body: isFormData ? body : body !== undefined ? JSON.stringify(body) : undefined,
      signal: controller.signal,
    })
  } catch (fetchErr) {
    if (fetchErr?.name === 'AbortError') {
      throw new Error('Request timed out. Please check your connection and try again.')
    }
    throw fetchErr
  } finally {
    clearTimeout(timer)
  }

  const data = await res.json().catch(() => ({}))
  if (!res.ok) {
    const details = Array.isArray(data.details) ? ` (${data.details.join(', ')})` : ''
    const err = new Error((data.error || 'Request failed') + details)
    err.status = res.status
    throw err
  }
  return data
}

export const api = {
  // Health Check
  getHealth: async () => {
    const res = await fetch(`${API_ROOT}/health`)
    if (!res.ok) throw new Error('Backend unavailable')
    return res.json()
  },

  // Admin Auth
  adminLogin: (email, password) =>
    request('/auth/login', { method: 'POST', body: { email, password } }),
  getAdminMe: (token) => request('/auth/me', { token }),
  replaceAdminCredentials: (token, payload) =>
    request('/auth/credentials', { method: 'PUT', token, body: payload }),
  adminLogout: (token) => request('/auth/logout', { method: 'POST', token }),

  // Student Auth
  studentLogin: (identifier, password) =>
    request('/auth/student/login', { method: 'POST', body: { identifier, password } }),
  getStudentMe: (token) => request('/auth/student/me', { token }),
  studentLogout: (token) => request('/auth/student/logout', { method: 'POST', token }),

  // Courses (Cloudinary Image + MongoDB)
  listCourses: (query = '') => request(`/courses${query}`),
  getCourse: (id) => request(`/courses/${id}`),
  createCourse: (token, formData) =>
    request('/courses', { method: 'POST', token, body: formData, isFormData: true }),
  updateCourse: (token, id, formData) =>
    request(`/courses/${id}`, { method: 'PUT', token, body: formData, isFormData: true }),
  deleteCourse: (token, id) => request(`/courses/${id}`, { method: 'DELETE', token }),

  // Admin: Students & Dashboard Analytics
  getAdminDashboard: (token) => request('/admin/dashboard', { token }),
  listStudents: (token) => request('/students', { token }),
  createStudent: (token, payload) =>
    request('/students', {
      method: 'POST',
      token,
      body: payload,
      isFormData: payload instanceof FormData,
    }),
  updateStudent: (token, id, payload) =>
    request(`/students/${id}`, {
      method: 'PUT',
      token,
      body: payload,
      isFormData: payload instanceof FormData,
    }),
  updateStudentStatus: (token, id, isActive) =>
    request(`/students/${id}/status`, { method: 'PATCH', token, body: { isActive } }),
  deleteStudent: (token, id) => request(`/students/${id}`, { method: 'DELETE', token }),

  // Study Materials (Cloudinary PDF)
  listMaterials: (token, query = '') => request(`/materials${query}`, { token }),
  uploadMaterial: (token, formData) =>
    request('/materials', { method: 'POST', token, body: formData, isFormData: true }),
  updateMaterial: (token, id, formData) =>
    request(`/materials/${id}`, { method: 'PUT', token, body: formData, isFormData: true }),
  deleteMaterial: (token, id) => request(`/materials/${id}`, { method: 'DELETE', token }),

  // Videos (Cloudinary Direct + YouTube)
  listVideos: (query = '') => request(`/videos${query}`),
  getVideoUploadSignature: (token, folder = 'video') =>
    request(`/videos/upload-signature?folder=${folder}`, { token }),
  uploadDirectToCloudinary: async (file, sigData, resourceType = 'video') => {
    const fd = new FormData()
    fd.append('file', file)
    fd.append('api_key', sigData.apiKey)
    fd.append('timestamp', String(sigData.timestamp))
    fd.append('signature', sigData.signature)
    fd.append('folder', sigData.folder)

    const res = await fetch(
      `https://api.cloudinary.com/v1_1/${sigData.cloudName}/${resourceType}/upload`,
      { method: 'POST', body: fd }
    )
    const data = await res.json().catch(() => ({}))
    if (!res.ok) {
      throw new Error(data.error?.message || 'Cloudinary upload failed')
    }
    return data
  },
  uploadVideo: (token, payload) =>
    request('/videos', {
      method: 'POST',
      token,
      body: payload,
      isFormData: payload instanceof FormData,
    }),
  updateVideo: (token, id, payload) =>
    request(`/videos/${id}`, {
      method: 'PUT',
      token,
      body: payload,
      isFormData: payload instanceof FormData,
    }),
  deleteVideo: (token, id) => request(`/videos/${id}`, { method: 'DELETE', token }),

  // Gallery (Cloudinary)
  listGallery: (query = '') => request(`/gallery${query}`),
  uploadGalleryPhoto: (token, formData) =>
    request('/gallery', { method: 'POST', token, body: formData, isFormData: true }),
  updateGalleryPhoto: (token, id, formData) =>
    request(`/gallery/${id}`, { method: 'PUT', token, body: formData, isFormData: true }),
  deleteGalleryPhoto: (token, id) => request(`/gallery/${id}`, { method: 'DELETE', token }),

  // Enquiries (Official Email)
  submitEnquiry: (payload) => request('/enquiries', { method: 'POST', body: payload }),

  // Certificates (Cloudinary PDF/Image + Student Portal)
  listCertificates: (token, query = '') => request(`/certificates${query}`, { token }),
  uploadCertificate: (token, formData) =>
    request('/certificates', { method: 'POST', token, body: formData, isFormData: true }),
  updateCertificate: (token, id, formData) =>
    request(`/certificates/${id}`, { method: 'PUT', token, body: formData, isFormData: true }),
  deleteCertificate: (token, id) => request(`/certificates/${id}`, { method: 'DELETE', token }),

  // Popup Notifications (Cloudinary Image + Schedule + On/Off)
  getActiveNotifications: () => request('/notifications/active'),
  listNotifications: (token) => request('/notifications', { token }),
  createNotification: (token, formData) =>
    request('/notifications', { method: 'POST', token, body: formData, isFormData: true }),
  updateNotification: (token, id, formData) =>
    request(`/notifications/${id}`, { method: 'PUT', token, body: formData, isFormData: true }),
  toggleNotificationStatus: (token, id, isActive) =>
    request(`/notifications/${id}/status`, { method: 'PATCH', token, body: { isActive } }),
  deleteNotification: (token, id) => request(`/notifications/${id}`, { method: 'DELETE', token }),

  // Student Registration & Check Status
  submitRegistration: (formData) =>
    request('/registrations', { method: 'POST', body: formData, isFormData: true }),
  checkRegistrationStatus: (registrationNo, dobOrMobile) =>
    request(
      `/registrations/status?registrationNo=${encodeURIComponent(registrationNo)}&dobOrMobile=${encodeURIComponent(dobOrMobile)}`
    ),
  listRegistrations: (token) => request('/registrations', { token }),
  updateRegistration: (token, id, payload) =>
    request(`/registrations/${id}`, {
      method: 'PUT',
      token,
      body: payload,
      isFormData: payload instanceof FormData,
    }),
  deleteRegistration: (token, id) => request(`/registrations/${id}`, { method: 'DELETE', token }),

  // Site Settings (Payment QR, UPI ID, Digital Signature, Stamp)
  getSiteSettings: () => request('/settings'),
  updateSiteSettings: (token, formData) =>
    request('/settings', { method: 'PUT', token, body: formData, isFormData: true }),
}
