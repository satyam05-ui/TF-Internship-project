import { useState, type FormEvent } from 'react'

interface AddTaskFormProps {
  onAdd: (title: string) => void
}

export function AddTaskForm({ onAdd }: AddTaskFormProps) {
  const [title, setTitle] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmedTitle = title.trim()
    if (!trimmedTitle) return

    onAdd(trimmedTitle)
    setTitle('')
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <label className="sr-only" htmlFor="new-task">Task title</label>
      <span className="plus" aria-hidden="true">＋</span>
      <input
        id="new-task"
        value={title}
        onChange={event => setTitle(event.target.value)}
        placeholder="Write a task..."
        maxLength={100}
      />
      <button type="submit" disabled={!title.trim()}>
        Add task <span aria-hidden="true">↗</span>
      </button>
    </form>
  )
}
