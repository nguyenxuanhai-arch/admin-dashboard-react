import api from './api';

export async function login(email, password) {
  const response = await api.post('/auth/login', { email, password });
  const payload = response.data?.data;

  return {
      token: payload.token,
      refreshToken: payload.refreshToken,
      userId: payload.user.id
  }
}