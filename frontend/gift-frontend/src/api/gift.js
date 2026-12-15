import axios from 'axios'

const giftApi = axios.create({
  baseURL: 'http://localhost:8081/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token if available
giftApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const getCategories = async () => {
  const response = await giftApi.get('/categories')
  return response.data
}

export default giftApi