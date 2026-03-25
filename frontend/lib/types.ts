export type Priority = "low" | "medium" | "high";
export type Status   = "todo" | "in_progress" | "completed";

export interface User {
  id: number;
  name: string;
  email: string;
  is_active: boolean;
  created_at: string;
}

export interface AuthTokenResponse {
  access_token: string;
  token_type: string;
  user: User;
}

export interface Person {
  id: number;
  name: string;
  email: string;
  avatar_color: string;
  avatar_emoji?: string;
  created_at: string;
  task_count: number;
}

export interface Category {
  id: number;
  name: string;
  color: string;
  icon: string;
  created_at: string;
  task_count: number;
}

export interface Task {
  id: number;
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  start_date?: string;
  end_date?: string;
  reminder_at?: string;
  reminder_sent: boolean;
  assignee_id?: number;
  category_id?: number;
  assignee?: Person;
  category?: Category;
  created_at: string;
  updated_at: string;
}

export interface DashboardStats {
  total: number;
  completed: number;
  in_progress: number;
  todo: number;
  progress_percentage: number;
  priority: {
    high: number;
    medium: number;
    low: number;
  };
}

export interface Notification {
  type: "reminder" | "overdue";
  task_id: number;
  task_title: string;
  message: string;
  time: string;
}

// Form types
export interface TaskFormData {
  title: string;
  description?: string;
  priority: Priority;
  status: Status;
  start_date?: string;
  end_date?: string;
  reminder_at?: string;
  assignee_id?: number;
  category_id?: number;
}

export interface PersonFormData {
  name: string;
  email: string;
  avatar_color: string;
  avatar_emoji?: string;
}

export interface CategoryFormData {
  name: string;
  color: string;
  icon: string;
}