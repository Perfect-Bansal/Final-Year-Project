import axiosInstance from "./axiosinstance";

const USERS_BASE = "/api/users";

export interface ApiResponse<T = unknown> {
  success: boolean;
  message?: string;
  data?: T;
}

export interface UserNotifications {
  projectUpdates: boolean;
  taskAssignments: boolean;
  joinRequests: boolean;
  groupChatMessages: boolean;
  deadlineReminders: boolean;
}

export interface UserProfile {
  _id: string;
  Fullname: string;
  username?: string;
  email: string;
  bio?: string;
  skills?: string;
  portfolioUrl?: string;
  preferredRole?: string;
  preferredDomain?: string;
  notifications?: UserNotifications;
  darkMode?: boolean;
  profilePublic?: boolean;
  isVerified?: boolean;
  createdAt?: string;
  updatedAt?: string;
}

export interface GetMeResponse {
  user: UserProfile;
}

/** Get current user profile and settings (requires auth). */
export const getMe = async (): Promise<ApiResponse<GetMeResponse>> => {
  const response = await axiosInstance.get<ApiResponse<GetMeResponse>>(
    `${USERS_BASE}/me`
  );
  return response.data;
};

/** Update profile, preferences, notifications, appearance, privacy. */
export const updateMe = async (payload: Partial<UserProfile> & {
  notifications?: Partial<UserNotifications>;
}): Promise<ApiResponse<GetMeResponse>> => {
  const response = await axiosInstance.patch<ApiResponse<GetMeResponse>>(
    `${USERS_BASE}/me`,
    payload
  );
  return response.data;
};

/** Change password. */
export const updatePassword = async (data: {
  currentPassword: string;
  newPassword: string;
}): Promise<ApiResponse<null>> => {
  const response = await axiosInstance.patch<ApiResponse<null>>(
    `${USERS_BASE}/me/password`,
    data
  );
  return response.data;
};
