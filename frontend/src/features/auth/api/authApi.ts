import { apiClient } from "@/lib/apiClient";

export interface AuthUser {
  id: number;
  email: string;
  role: string;
}

export interface AuthResponse {
  accessToken: string;
  user: AuthUser;
}

export interface RegisterRequest {
  email: string;
  password: string;
  role?: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export async function registerUser(input: RegisterRequest): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/auth/register", {
    email: input.email.trim().toLowerCase(),
    password: input.password,
    role: input.role ?? "MERCHANT",
  });
  return data;
}

export async function loginUser(input: LoginRequest): Promise<AuthResponse> {
  const { data } = await apiClient.post<AuthResponse>("/auth/login", {
    email: input.email.trim().toLowerCase(),
    password: input.password,
  });
  return data;
}

export async function fetchCurrentUser(): Promise<{ user: AuthUser }> {
  const { data } = await apiClient.get<{ user: AuthUser }>("/auth/me");
  return data;
}
