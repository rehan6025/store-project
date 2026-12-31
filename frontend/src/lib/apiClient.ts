import axios from "axios";

const DEFAULT_API_BASE_URL = "http://localhost:3000";

export const API_BASE_URL: string =
  import.meta.env.VITE_API_BASE_URL?.trim() || DEFAULT_API_BASE_URL;

export const MERCHANT_TOKEN_STORAGE_KEY = "sellvia.auth.token";

export function getStoredMerchantToken(): string | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage.getItem(MERCHANT_TOKEN_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function setStoredMerchantToken(token: string | null): void {
  try {
    if (typeof window === "undefined") return;
    if (token) {
      window.localStorage.setItem(MERCHANT_TOKEN_STORAGE_KEY, token);
    } else {
      window.localStorage.removeItem(MERCHANT_TOKEN_STORAGE_KEY);
    }
  } catch {
    // Ignore storage errors in restricted environments.
  }
}

export const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

apiClient.interceptors.request.use((config) => {
  const token = getStoredMerchantToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
