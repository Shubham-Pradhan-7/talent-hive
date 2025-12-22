import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api'

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // Don't redirect on 401 - let components handle it
    // This prevents infinite redirect loops
    return Promise.reject(error)
  }
)

// Auth API
export const authAPI = {
  signup: (data) => api.post('/auth/signup', data),
  login: (data) => api.post('/auth/login', data),
  logout: () => api.post('/auth/logout'),
  me: () => api.get('/auth/me'),
}

// Public API
export const publicAPI = {
  listPortfolio: (params) => api.get('/public/portfolio', { params }),
  getPortfolioItem: (slug) => api.get(`/public/portfolio/${slug}`),
  createInquiry: (data) => api.post('/public/inquiries', data),
  listTestimonials: () => api.get('/public/testimonials'),
}

// Creator API
export const creatorAPI = {
  listInquiries: () => api.get('/creator/inquiries'),
  updateInquiryStatus: (id, status) => api.patch(`/creator/inquiries/${id}`, { status }),
  convertInquiry: (id, data) => api.post(`/creator/inquiries/${id}/convert`, data),
  listProjects: () => api.get('/creator/projects'),
  listPortfolioItems: () => api.get('/creator/portfolio'),
  createPortfolioItem: (data) => api.post('/creator/portfolio', data),
  updatePortfolioItem: (id, data) => api.patch(`/creator/portfolio/${id}`, data),
  deletePortfolioItem: (id) => api.delete(`/creator/portfolio/${id}`),
  // Feedback management
  getProjectFeedbacks: (projectId) => api.get(`/creator/projects/${projectId}/feedbacks`),
  toggleFeedbackTestimonial: (projectId, feedbackId, data) => api.post(`/creator/projects/${projectId}/feedback/${feedbackId}/testimonial`, data),
}

// Client API
export const clientAPI = {
  listProjects: () => api.get('/client/projects'),
  addFeedback: (projectId, data) => api.post(`/client/projects/${projectId}/feedback`, data),
  approveFinal: (projectId) => api.post(`/client/projects/${projectId}/approve-final`),
}

// Project API (shared)
export const projectAPI = {
  getProject: (id) => api.get(`/projects/${id}`),
  listMilestones: (id) => api.get(`/projects/${id}/milestones`),
  listFeedbacks: (id) => api.get(`/projects/${id}/feedbacks`),
  addMilestone: (id, data) => api.post(`/projects/${id}/milestones`, data),
}

export default api

