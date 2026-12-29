import { useEffect, useRef, useState } from 'react'
import type { KeyboardEvent } from 'react'
import type { Task } from '../types'

interface TaskCardProps {
  task: Task
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onRename: (id: string, title: string) => void
}

export function TaskCard({ task, onToggle, onDelete, onRename }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false)
  const [draftTitle, setDraftTitle] = useState(task.title)
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (isEditing) inputRef.current?.focus()
  }, [isEditing])

  function startEditing() {
    setDraftTitle(task.title)
    setIsEditing(true)
  }

  function saveTitle() {
    const title = draftTitle.trim()
    if (title.length > 0 && title !== task.title) onRename(task.id, title)
    setDraftTitle(title || task.title)
    setIsEditing(false)
  }

  function handleEditKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'Enter') {
      event.preventDefault()
      saveTitle()
    }
    if (event.key === 'Escape') {
      setDraftTitle(task.title)
      setIsEditing(false)
    }
  }

  return (
    <article className={`task-card ${task.status === 'done' ? 'task-done' : ''}`}>
      <button
        type="button"
        className={`check ${task.status === 'done' ? 'checked' : ''}`}
        onClick={() => onToggle(task.id)}
        aria-label={task.status === 'done' ? `Mark ${task.title} as active` : `Mark ${task.title} as completed`}
        aria-pressed={task.status === 'done'}
      >
        {task.status === 'done' ? '✓' : ''}
      </button>

      <div className="task-content">
        {isEditing ? (
          <input
            ref={inputRef}
            className="edit-input"
            value={draftTitle}
            onChange={event => setDraftTitle(event.target.value)}
            onBlur={saveTitle}
            onKeyDown={handleEditKeyDown}
            maxLength={100}
            aria-label="Edit task title"
          />
        ) : (
          <button type="button" className="task-title" onClick={startEditing} title="Click to edit task">
            {task.title}
          </button>
        )}
        <span className="task-date">
          Added {new Date(task.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
        </span>
      </div>

      <span className={`status-pill ${task.status}`}>
        {task.status === 'done' ? 'Completed' : 'In progress'}
      </span>
      <button
        type="button"
        className="delete-btn"
        onClick={() => onDelete(task.id)}
        aria-label={`Delete ${task.title}`}
        title="Delete task"
      >
        ×
      </button>
    </article>
  )
}
