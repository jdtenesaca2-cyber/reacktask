export interface Task {
  id: number;
  title: string;
  priority: string;
  completed: boolean;
  createdAt?: string;
  updatedAt?: string;
}
