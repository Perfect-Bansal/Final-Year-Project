import axiosInstance from "./axiosinstance";
import type { ApiResponse } from "./authapi";

const PROJECTS_BASE = "/api/projects";
const USERS_BASE = "/api/users";

export interface ProjectOwner {
  _id: string;
  Fullname: string;
  email: string;
}

export interface ProjectUser {
  _id: string;
  Fullname: string;
  email: string;
  username?: string;
}

export interface Project {
  _id: string;
  name: string;
  description: string;
  category: string;
  techStack: string;
  priority: "High" | "Medium" | "Low";
  status: "Active" | "On Hold" | "Completed";
  isPublic: boolean;
  startDate: string | null;
  endDate: string | null;
  requiredRoles: string;
  memberEmails: string[];
  assignedUsers?: ProjectUser[];
  progress: number;
  owner: ProjectOwner;
  createdAt: string;
  updatedAt: string;
}

export interface ProjectPayload {
  name: string;
  description?: string;
  category?: string;
  techStack?: string;
  priority?: "High" | "Medium" | "Low";
  status?: "Active" | "On Hold" | "Completed";
  isPublic?: boolean;
  startDate?: string;
  endDate?: string;
  requiredRoles?: string;
  memberEmails?: string[];
  assignedUserIds?: string[];
  progress?: number;
}

/** List users for project assignment (search optional). */
export const getUsersForAssignment = async (
  search?: string
): Promise<ApiResponse<{ users: ProjectUser[] }>> => {
  const params = search ? { search, limit: 50 } : { limit: 50 };
  const response = await axiosInstance.get<ApiResponse<{ users: ProjectUser[] }>>(
    `${USERS_BASE}/list`,
    { params }
  );
  return response.data;
};

export const getProjects = async (): Promise<
  ApiResponse<{ projects: Project[] }>
> => {
  const response = await axiosInstance.get(PROJECTS_BASE);
  return response.data;
};

export const getProject = async (
  id: string
): Promise<ApiResponse<{ project: Project }>> => {
  const response = await axiosInstance.get(`${PROJECTS_BASE}/${id}`);
  return response.data;
};

export const createProject = async (
  payload: ProjectPayload
): Promise<ApiResponse<{ project: Project }>> => {
  const response = await axiosInstance.post(PROJECTS_BASE, payload);
  return response.data;
};

export const updateProject = async (
  id: string,
  payload: Partial<ProjectPayload>
): Promise<ApiResponse<{ project: Project }>> => {
  const response = await axiosInstance.put(`${PROJECTS_BASE}/${id}`, payload);
  return response.data;
};

export const deleteProject = async (
  id: string
): Promise<ApiResponse<null>> => {
  const response = await axiosInstance.delete(`${PROJECTS_BASE}/${id}`);
  return response.data;
};
