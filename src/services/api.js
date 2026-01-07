import axios from 'axios'

// Use proxy in development, direct URL in production
const isDev = import.meta.env.DEV
const PATROL_URL = isDev ? '/api/patrol' : import.meta.env.VITE_PATROL_API_URL
const INCIDENT_URL = isDev ? '/api/incident' : import.meta.env.VITE_INCIDENT_API_URL

const patrolApi = axios.create({ baseURL: PATROL_URL })
const incidentApi = axios.create({ baseURL: INCIDENT_URL })

// JWT Token Management
const TOKEN_KEY = 'siskam_token'

export const setToken = (token) => {
  localStorage.setItem(TOKEN_KEY, token)
}

export const getToken = () => {
  return localStorage.getItem(TOKEN_KEY)
}

export const removeToken = () => {
  localStorage.removeItem(TOKEN_KEY)
}

// Add token to request headers
patrolApi.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

incidentApi.interceptors.request.use((config) => {
  const token = getToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const api = {
  login: async (username, password) => {
    try {
      console.log('Attempting login with:', username)
      const res = await patrolApi.post('/auth/login', { username, password })
      console.log('Login response:', res.data)
      const token = res.data?.token || res.data?.data?.token
      console.log('Token extracted:', token)
      if (token) {
        setToken(token)
        console.log('Token saved to localStorage')
      }
      return res.data
    } catch (error) {
      console.error('Login error:', error.response?.data || error.message)
      throw error
    }
  },
  logout: () => {
    removeToken()
  },
  getActiveOfficers: async () => {
    try {
      console.log('Fetching from:', PATROL_URL + '/officers')
      const res = await patrolApi.get('/officers')
      console.log('Response:', res.data)
      const allOfficers = res.data?.data ?? []
      const activeOfficers = allOfficers.filter(off => off.status?.toLowerCase() === 'on_duty')
      return activeOfficers
    } catch (error) {
      console.error('Error fetching officers:', error.response?.status, error.response?.data?.message)
      
      // TEMPORARY: Return mock data while waiting for public endpoint
      // TODO: Remove this after Patrol Service provides public endpoint
      console.warn('Using mock data - waiting for public endpoint from Patrol Service')
      return [
        {
          id: 1,
          name: 'Budi Santoso',
          position: 'Koordinator Keamanan',
          phone_number: '081234567890',
          location: 'Sektor A - Jalan Utama',
          status: 'on_duty'
        },
        {
          id: 2,
          name: 'Ahmad Rizki',
          position: 'Petugas Patroli',
          phone_number: '081234567891',
          location: 'Sektor B - Area Perumahan',
          status: 'on_duty'
        },
        {
          id: 3,
          name: 'Siti Nurhaliza',
          position: 'Petugas Patroli',
          phone_number: '081234567892',
          location: 'Sektor C - Taman Kota',
          status: 'on_duty'
        }
      ]
    }
  },
  createIncident: async (data) => {
    return await incidentApi.post('/incidents', data)
  },
}
