import { useState } from 'react'
import { getErrorMessage } from '../api/client'
import { STATUS_LABELS, TASK_STATUSES } from '../api/tasks'
import type { Task, TaskStatus } from '../api/tasks'
import { useDeleteTask, useUpdateTask } from '../hooks/useTasks'
import TaskForm from './TaskForm'

export default function TaskItem({ task }: { task: Task }) {
  const [isEditing, setIsEditing] = useState(false)
  const update = useUpdateTask()
  const remove = useDeleteTask()

  const isBusy = update.isPending || remove.isPending
  const error = update.error ?? remove.error
  const shownStatus = (update.isPending && update.variables.data.status) || task.status

  if (isEditing) {
    return (
      <li className="task-item">
        <TaskForm
          initialValues={task}
          submitLabel="Save"
          isPending={update.isPending}
          error={update.error}
          onSubmit={(data) =>
            update.mutate({ id: task.id, data }, { onSuccess: () => setIsEditing(false) })
          }
          onCancel={() => {
            update.reset()
            setIsEditing(false)
          }}
        />
      </li>
    )
  }

  return (
    <li className="task-item">
      <h3>{task.title}</h3>
      {task.description && <p className="task-description">{task.description}</p>}

      <div className="task-actions">
        <select aria-label={`Status of ${task.title}`} value={shownStatus} disabled={isBusy}
          onChange={(e) =>
            update.mutate({ id: task.id, data: { status: e.target.value as TaskStatus } })
          }>
          {TASK_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
        <button type="button" disabled={isBusy}
          onClick={() => {
            update.reset()
            setIsEditing(true)
          }}>
          Edit
        </button>
        <button type="button" disabled={isBusy}
          onClick={() => {
            if (window.confirm(`Delete "${task.title}"?`)) remove.mutate(task.id)
          }}>
          {remove.isPending ? 'Deleting...' : 'Delete'}
        </button>
      </div>

      {error && <p role="alert" className="form-error">{getErrorMessage(error)}</p>}
    </li>
  )
}