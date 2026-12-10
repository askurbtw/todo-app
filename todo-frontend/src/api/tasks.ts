import { api } from './client.ts'

export const TASK_STATUSES = ['todo', 'in_progress', 'done'] as const
export type TaskStatus = (typeof TASK_STATUSES)[number]

export const STATUS_LABELS: Record<TaskStatus, string> = {
  todo: 'To do',
  in_progress: 'In progress',
  done: 'Done',
}

export type Task = {
  id: string
  title: string
  description: string | null
  status: TaskStatus
  createdAt: string
  updatedAt: string
}

export type TaskInput = {
  title: string
  description: string | null
  status: TaskStatus
}

export const getTasks = (status?: TaskStatus, signal?: AbortSignal) =>
  api<{ tasks: Task[] }>(status ? `/tasks?status=${status}` : '/tasks', { signal })

export const createTask = (data: TaskInput) =>
  api<{ task: Task }>('/tasks', { method: 'POST', body: JSON.stringify(data) })

export const updateTask = (id: string, data: Partial<TaskInput>) =>
  api<{ task: Task }>(`/tasks/${id}`, { method: 'PATCH', body: JSON.stringify(data) })

export const deleteTask = (id: string) => api<null>(`/tasks/${id}`, { method: 'DELETE' })