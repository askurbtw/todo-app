import { keepPreviousData, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { createTask, deleteTask, getTasks, updateTask } from '../api/tasks'
import type { TaskInput, TaskStatus } from '../api/tasks'

const TASKS_KEY = ['tasks'] as const

export function useTasks(status?: TaskStatus) {
  return useQuery({
    queryKey: [...TASKS_KEY, status ?? 'all'],
    queryFn: ({ signal }) => getTasks(status, signal),
    select: (data) => data.tasks,
    
    placeholderData: keepPreviousData,
  })
}


function useInvalidateTasks() {
  const queryClient = useQueryClient()
  return () => queryClient.invalidateQueries({ queryKey: TASKS_KEY })
}

export function useCreateTask() {
  const invalidate = useInvalidateTasks()
  return useMutation({ mutationFn: createTask, onSuccess: invalidate })
}

export function useUpdateTask() {
  const invalidate = useInvalidateTasks()
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: Partial<TaskInput> }) => updateTask(id, data),
    onSuccess: invalidate,
  })
}

export function useDeleteTask() {
  const invalidate = useInvalidateTasks()
  return useMutation({ mutationFn: deleteTask, onSuccess: invalidate })
}