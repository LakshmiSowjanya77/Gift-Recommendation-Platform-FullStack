import authApi from './axios'

export const signup = async (data) => {
  const response = await authApi.post('/auth/signup', data)
  return response.data
}

export const login = async (data) => {
  const response = await authApi.post('/auth/login', data)
  return response.data
}

export const getMe = async () => {
  const response = await authApi.get('/auth/me')
  return response.data
}