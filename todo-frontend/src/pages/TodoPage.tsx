import { useQuery, useQueryClient } from '@tanstack/react-query'
import { Navigate, useNavigate, useSearchParams } from 'react-router-dom'
import { getMe } from '../api/auth'
import { ApiError, getErrorMessage, tokenStorage } from '../api/client'
import { STATUS_LABELS, TASK_STATUSES } from '../api/tasks'
import TaskForm from '../components/TaskForm'
import TaskItem from '../components/TaskItem'
import { useCreateTask, useTasks } from '../hooks/useTasks'


export default function TodoPage() {
  const hasToken = Boolean(tokenStorage.get())
  const me = useQuery({ queryKey: ['me'], queryFn: getMe, enabled: hasToken })

  const isUnauthorized = me.error instanceof ApiError && me.error.status === 401
  if (!hasToken || isUnauthorized) return <Navigate to="/login" replace />
  if (me.isPending) return <p>Loading...</p>
  // сервер недоступний — не розлогінюємо, а даємо спробувати ще раз
  if (!me.data) {
    return (
      <div role="alert">
        <p>{getErrorMessage(me.error)}</p>
        <button type="button" onClick={() => me.refetch()}>Retry</button>
      </div>
    )
  }

  return <TodoList nickname={me.data.user.nickname} />
}

function TodoList({ nickname }: { nickname: string }) {
  const navigate = useNavigate()
  const queryClient = useQueryClient()

  // фільтр живе в URL (?status=done), тож переживає перезавантаження
  const [searchParams, setSearchParams] = useSearchParams()
  const status = TASK_STATUSES.find((s) => s === searchParams.get('status'))

  const tasks = useTasks(status)
  const create = useCreateTask()

  const logout = () => {
    tokenStorage.clear()
    queryClient.clear() // щоб наступний користувач не побачив чужі дані
    navigate('/login', { replace: true })
  }

  return (
    <main className="todo-page">
      <header className="todo-header">
        <h1>{nickname}'s tasks</h1>
        <button type="button" onClick={logout}>Log out</button>
      </header>

      <TaskForm
        submitLabel="Add task"
        isPending={create.isPending}
        error={create.error}
        onSubmit={(values, reset) => create.mutate(values, { onSuccess: reset })}
      />

      <nav className="task-filter" aria-label="Filter by status">
        <button type="button" aria-pressed={!status} onClick={() => setSearchParams({})}>
          All
        </button>
        {TASK_STATUSES.map((s) => (
          <button key={s} type="button" aria-pressed={status === s}
            onClick={() => setSearchParams({ status: s })}>
            {STATUS_LABELS[s]}
          </button>
        ))}
      </nav>

      {tasks.isPending && <p>Loading tasks...</p>}
      {tasks.isError && <p role="alert" className="form-error">{getErrorMessage(tasks.error)}</p>}
      {tasks.data?.length === 0 && <p>No tasks yet</p>}

      <ul className="task-list" style={{ opacity: tasks.isPlaceholderData ? 0.5 : 1 }}>
        {tasks.data?.map((task) => <TaskItem key={task.id} task={task} />)}
      </ul>
    </main>
  )
}