import axios from 'axios'

const orderApi = axios.create({
  baseURL: 'http://localhost:8084/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Attach token
orderApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const createOrder = async (data) => {
  const response = await orderApi.post('/orders', data)
  return response.data
}

export const getMyOrders = async (userId) => {
  const response = await orderApi.get(`/orders/user/${userId}`)
  return response.data
}

export default orderApi