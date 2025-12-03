import { AUTH_STORAGE_KEYS } from "../configs/authConfig";

const storage = window.localStorage;

export function saveAuth({ token, refreshToken, userId }) {
    if (!token) return;

    storage.setItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN, token);

    if (refreshToken) {
        storage.setItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN, refreshToken);
    }

    if (userId) {
        storage.setItem(AUTH_STORAGE_KEYS.USER_ID, String(userId));
    }
}

export function getAccessToken() {
    return storage.getItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
}

export function getRefreshToken() {
    return storage.getItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
}

export function getUserId() {
    return storage.getItem(AUTH_STORAGE_KEYS.USER_ID);
}

export function clearAuth() {
    storage.removeItem(AUTH_STORAGE_KEYS.ACCESS_TOKEN);
    storage.removeItem(AUTH_STORAGE_KEYS.REFRESH_TOKEN);
    storage.removeItem(AUTH_STORAGE_KEYS.USER_ID);
}

export function isAuthenticated() {
    return !!getAccessToken();
}
