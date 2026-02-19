import axiosInstance from "./axiosinstance";
import type { ApiResponse } from "./authapi";

const BOARDS_BASE = "/api/boards";

export interface BoardTask {
  _id?: string;
  id?: string;
  title: string;
  description?: string;
  dueDate?: string;
  date?: string;
  assignee?: string;
  priority?: "High" | "Medium" | "Low";
  storyPoints?: number;
  order?: number;
}

export interface BoardColumn {
  _id?: string;
  id?: string;
  title: string;
  order?: number;
  tasks: BoardTask[];
}

export interface Board {
  _id: string;
  project: { _id: string; name: string };
  columns: BoardColumn[];
  createdAt?: string;
  updatedAt?: string;
}

export const getBoards = async (): Promise<
  ApiResponse<{ boards: Board[] }>
> => {
  const response = await axiosInstance.get(BOARDS_BASE);
  return response.data;
};

export const getBoardByProject = async (
  projectId: string
): Promise<ApiResponse<{ board: Board }>> => {
  const response = await axiosInstance.get(BOARDS_BASE + "/by-project", {
    params: { projectId },
  });
  return response.data;
};

export const getBoard = async (
  boardId: string
): Promise<ApiResponse<{ board: Board }>> => {
  const response = await axiosInstance.get(`${BOARDS_BASE}/${boardId}`);
  return response.data;
};

export const updateBoard = async (
  boardId: string,
  payload: { columns: BoardColumn[] }
): Promise<ApiResponse<{ board: Board }>> => {
  const response = await axiosInstance.put(`${BOARDS_BASE}/${boardId}`, payload);
  return response.data;
};
