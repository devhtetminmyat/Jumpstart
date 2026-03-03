import axios from 'axios'

const API_BASE = 'http://localhost:8000/api'
const AI_BASE = 'http://localhost:8001'

const api = axios.create({
  baseURL: API_BASE,
})

// Attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

// Handle 401 → logout
api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('vendor')
      window.location.href = '/stores'
    }
    return Promise.reject(err)
  }
)

export const authAPI = {
  signup: (data) => api.post('/vendors/signup/', data),
  login: (data) => api.post('/vendors/login/', data),
  profile: () => api.get('/vendors/profile/'),
}

export const productsAPI = {
  list: () => api.get('/products/'),
  create: (formData) => api.post('/products/', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),
  delete: (id) => api.delete(`/products/${id}/`),
}

export const aiAPI = {
  generateProduct: async (imageFile) => {
    const formData = new FormData()
    formData.append('image', imageFile)
    const res = await axios.post(`${AI_BASE}/generate-product/`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    })
    return res.data
  }
}

export default api
