import axiosInstance from "./axiosinstance";

const AUTH_BASE = "/api/auth";

export interface RegisterData {
  Fullname: string;
  email: string;
  password: string;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface AuthUser {
  id: string;
  email: string;
  fullName: string;
  isVerified: boolean;
}

export interface RegisterResponse {
  user: AuthUser;
}

export interface LoginResponse {
  token: string;
  user: AuthUser;
}

export const register = async (
  data: RegisterData
): Promise<ApiResponse<RegisterResponse>> => {
  const response = await axiosInstance.post<ApiResponse<RegisterResponse>>(
    `${AUTH_BASE}/register`,
    data
  );
  return response.data;
};

export const login = async (
  data: LoginData
): Promise<ApiResponse<LoginResponse>> => {
  const response = await axiosInstance.post<ApiResponse<LoginResponse>>(
    `${AUTH_BASE}/login`,
    data
  );
  return response.data;
};

/** Verify email with token (GET). Used by verify-email/[token] page. Sends token in query to avoid path encoding issues. */
export const verifyEmail = async (
  token: string
): Promise<ApiResponse<{ verified: boolean }>> => {
  const response = await axiosInstance.get<ApiResponse<{ verified: boolean }>>(
    `${AUTH_BASE}/verify`,
    {
      params: { token },
      headers: { Accept: "application/json" },
    }
  );
  return response.data;
};

/** Health check for auth service. */
export const authHealth = async (): Promise<
  ApiResponse<{ service: string; status: string }>
> => {
  const response = await axiosInstance.get(
    `${AUTH_BASE}/health`
  );
  return response.data;
};
