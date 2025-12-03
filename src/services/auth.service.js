import httpClient from "./httpClient.js";
import {saveAuth, clearAuth,isAuthenticated} from "../utils/authStorage.js";

export async function login(email, password) {
  const response = await httpClient.post('/auth/login', { email, password });
  const payload = response.data?.data;

  const authData = {
      token: payload.token,
      refreshToken: payload.refreshToken,
      userId: payload.user.id
  }

  saveAuth(authData);
  return authData;
}

export function logout() {
    clearAuth();
}

export { isAuthenticated };