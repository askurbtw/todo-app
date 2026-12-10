import { useId, useState } from 'react'
import { getErrorMessage } from '../api/client'
import { STATUS_LABELS, TASK_STATUSES } from '../api/tasks'
import type { TaskInput, TaskStatus } from '../api/tasks'

type Props = {
  initialValues?: TaskInput
  submitLabel: string
  isPending: boolean
  error: Error | null
  onSubmit: (values: TaskInput, reset: () => void) => void
  onCancel?: () => void
}

const EMPTY: TaskInput = { title: '', description: null, status: 'todo' }

export default function TaskForm({
  initialValues = EMPTY, submitLabel, isPending, error, onSubmit, onCancel,
}: Props) {
  const id = useId()
  const [title, setTitle] = useState(initialValues.title)
  const [description, setDescription] = useState(initialValues.description ?? '')
  const [status, setStatus] = useState<TaskStatus>(initialValues.status)

  const reset = () => {
    setTitle('')
    setDescription('')
    setStatus('todo')
  }

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit({ title, description: description.trim() || null, status }, reset)
  }

  return (
    <form className="task-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label htmlFor={`${id}-title`}>Title</label>
        <input id={`${id}-title`} value={title} maxLength={100} required
          onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor={`${id}-description`}>Description</label>
        <textarea id={`${id}-description`} value={description} maxLength={2000}
          onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="form-group">
        <label htmlFor={`${id}-status`}>Status</label>
        <select id={`${id}-status`} value={status}
          onChange={(e) => setStatus(e.target.value as TaskStatus)}>
          {TASK_STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABELS[s]}</option>)}
        </select>
      </div>

      {error && <p role="alert" className="form-error">{getErrorMessage(error)}</p>}

      <div className="task-actions">
        <button type="submit" disabled={isPending}>{isPending ? 'Saving...' : submitLabel}</button>
        {onCancel && <button type="button" onClick={onCancel} disabled={isPending}>Cancel</button>}
      </div>
    </form>
  )
}