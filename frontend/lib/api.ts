import axios from "axios";
import {
  Task, Person, Category,
  DashboardStats, Notification,
  TaskFormData, PersonFormData, CategoryFormData,
  AuthTokenResponse, User,
} from "./types";

const api = axios.create({
  baseURL: "http://localhost:8000",
  headers: { "Content-Type": "application/json" },
});

// Attach JWT token from localStorage on every request
api.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem("auth_token") : null;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// ─── TASKS ───────────────────────────────────────────
export const taskApi = {
  getAll: (params?: {
    status?: string;
    priority?: string;
    assignee_id?: number;
    category_id?: number;
    sort_by?: string;
    order?: string;
  }) => api.get<Task[]>("/api/tasks", { params }).then(r => r.data),

  getById: (id: number) =>
    api.get<Task>(`/api/tasks/${id}`).then(r => r.data),

  create: (data: TaskFormData) =>
    api.post<Task>("/api/tasks", data).then(r => r.data),

  update: (id: number, data: Partial<TaskFormData>) =>
    api.put<Task>(`/api/tasks/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/api/tasks/${id}`).then(r => r.data),
};

// ─── PEOPLE ──────────────────────────────────────────
export const peopleApi = {
  getAll: () =>
    api.get<Person[]>("/api/people").then(r => r.data),

  getById: (id: number) =>
    api.get<Person>(`/api/people/${id}`).then(r => r.data),

  create: (data: PersonFormData) =>
    api.post<Person>("/api/people", data).then(r => r.data),

  update: (id: number, data: Partial<PersonFormData>) =>
    api.put<Person>(`/api/people/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/api/people/${id}`).then(r => r.data),
};

// ─── CATEGORIES ──────────────────────────────────────
export const categoryApi = {
  getAll: () =>
    api.get<Category[]>("/api/categories").then(r => r.data),

  create: (data: CategoryFormData) =>
    api.post<Category>("/api/categories", data).then(r => r.data),

  update: (id: number, data: Partial<CategoryFormData>) =>
    api.put<Category>(`/api/categories/${id}`, data).then(r => r.data),

  delete: (id: number) =>
    api.delete(`/api/categories/${id}`).then(r => r.data),
};

// ─── AUTH ────────────────────────────────────────────
export const authApi = {
  signup: (name: string, email: string, password: string) =>
    api.post<AuthTokenResponse>("/api/auth/signup", { name, email, password }).then(r => r.data),

  login: (email: string, password: string) =>
    api.post<AuthTokenResponse>("/api/auth/login", { email, password }).then(r => r.data),

  me: (token: string) =>
    axios.get<User>("http://localhost:8000/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    }).then(r => r.data),
};

// ─── DASHBOARD ───────────────────────────────────────
export const dashboardApi = {
  getStats: () =>
    api.get<DashboardStats>("/api/dashboard/stats").then(r => r.data),

  getNotifications: () =>
    api.get<Notification[]>("/api/dashboard/notifications").then(r => r.data),

  markNotificationSent: (taskId: number) =>
    api.post(`/api/dashboard/notifications/${taskId}/mark-sent`).then(r => r.data),

  getOverdue: () =>
    api.get<Task[]>("/api/dashboard/overdue").then(r => r.data),
};