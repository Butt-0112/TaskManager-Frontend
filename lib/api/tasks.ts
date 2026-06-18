import apiClient from "../axios";

export interface Task {
  id?: number;
  title: string;
  description: string;
  priority: number;
  deadline?:string;
  status: "pending" | "in_progress" ;
  user_id:number;
  createdAt?: string;
  updatedAt?: string;
}

export const createTask = async (payload: Task) => {
  return await apiClient.post("/api/tasks/new", payload);
};

export const getTasks = async (userId:number) => {
  return await apiClient.get(`/api/tasks/${userId}`);
};

export const updateTask = async (id: number, payload: Partial<Task>) => {
  return await apiClient.put(`/api/tasks/${id}`, payload);
};

export const deleteTask = async (id: number, user_id:number) => {
  return await apiClient.delete(`/api/${user_id}/tasks/${id}` );
};
export const fetchMostUrgent = async (userId: number) => {
  return await apiClient.get(`/api/${userId}/tasks/fetchMostUrgent`);

}
export const peekMostUrgent = async (userId: number): Promise<Task> => {
  return (await apiClient.get(`/api/${userId}/tasks/peekMostUrgent`)).data;

}