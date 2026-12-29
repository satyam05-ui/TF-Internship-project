import type { Task, TaskFilter } from '../types'
import { TaskCard } from './TaskCard'

interface TaskListProps {
  tasks: Task[]
  filter: TaskFilter
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onRename: (id: string, title: string) => void
}

export function TaskList({ tasks, filter, onToggle, onDelete, onRename }: TaskListProps) {
  if (tasks.length === 0) {
    const message = filter === 'done'
      ? 'No completed tasks yet.'
      : filter === 'active'
        ? 'You have finished everything on your list.'
        : 'Your task list is empty.'

    return (
      <div className="empty-state">
        <div className="empty-icon" aria-hidden="true">✓</div>
        <h3>{message}</h3>
        <p>{filter === 'done' ? 'Tasks you complete will appear here.' : 'Add a task above when you are ready to get started.'}</p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskCard
          key={task.id}
          task={task}
          onToggle={onToggle}
          onDelete={onDelete}
          onRename={onRename}
        />
      ))}
    </div>
  )
}
