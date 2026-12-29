import type { Task, TaskFilter } from '../types'
import { TaskList } from './TaskList'

interface TaskBoardProps {
  tasks: Task[]
  totalCount: number
  filter: TaskFilter
  onFilterChange: (filter: TaskFilter) => void
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onRename: (id: string, title: string) => void
}

const filters: { value: TaskFilter; label: string }[] = [
  { value: 'all', label: 'All tasks' },
  { value: 'active', label: 'Active' },
  { value: 'done', label: 'Completed' },
]

export function TaskBoard({ tasks, totalCount, filter, onFilterChange, onToggle, onDelete, onRename }: TaskBoardProps) {
  return (
    <section className="board-panel" aria-labelledby="board-title">
      <div className="board-heading">
        <div>
          <p className="eyebrow">YOUR WORKSPACE</p>
          <h2 id="board-title">My tasks <span className="total-badge">{totalCount}</span></h2>
          <p className="subheading">Keep track of what needs doing.</p>
        </div>
        <div className="filter-tabs" role="group" aria-label="Filter tasks">
          {filters.map(item => (
            <button
              key={item.value}
              type="button"
              className={filter === item.value ? 'filter active-filter' : 'filter'}
              onClick={() => onFilterChange(item.value)}
              aria-pressed={filter === item.value}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      <TaskList
        tasks={tasks}
        filter={filter}
        onToggle={onToggle}
        onDelete={onDelete}
        onRename={onRename}
      />

      <div className="board-footer">
        <span>Showing {tasks.length} of {totalCount} {totalCount === 1 ? 'task' : 'tasks'}</span>
        <span>{tasks.filter(task => task.status === 'done').length} completed</span>
      </div>
    </section>
  )
}
