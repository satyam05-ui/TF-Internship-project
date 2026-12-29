import { useMemo, useState } from 'react'
import { Header } from './components/Header'
import { AddTaskForm } from './components/AddTaskForm'
import { TaskBoard } from './components/TaskBoard'
import { useLocalStorage } from './hooks/useLocalStorage'
import type { Task, TaskFilter } from './types'

const starterTasks: Task[] = [
  {
    id: 'sample-1',
    title: 'Read through the internship assignment brief',
    status: 'done',
    createdAt: Date.now() - 1000 * 60 * 60 * 24 * 2,
  },
  {
    id: 'sample-2',
    title: 'Set up the React and TypeScript project',
    status: 'active',
    createdAt: Date.now() - 1000 * 60 * 60 * 8,
  },
  {
    id: 'sample-3',
    title: 'Build the task board layout',
    status: 'active',
    createdAt: Date.now() - 1000 * 60 * 60 * 3,
  },
]

export default function App() {
  const [tasks, setTasks] = useLocalStorage<Task[]>('taskflow-tasks-v1', starterTasks)
  const [filter, setFilter] = useState<TaskFilter>('all')

  const openCount = tasks.filter(task => task.status === 'active').length
  const visibleTasks = useMemo(() => {
    if (filter === 'all') return tasks
    return tasks.filter(task => task.status === filter)
  }, [tasks, filter])

  function addTask(title: string) {
    const newTask: Task = {
      id: crypto.randomUUID(),
      title,
      status: 'active',
      createdAt: Date.now(),
    }
    setTasks(previousTasks => [newTask, ...previousTasks])
  }

  function toggleTask(id: string) {
    setTasks(previousTasks => previousTasks.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'active' ? 'done' : 'active' }
        : task,
    ))
  }

  function deleteTask(id: string) {
    setTasks(previousTasks => previousTasks.filter(task => task.id !== id))
  }

  function renameTask(id: string, title: string) {
    setTasks(previousTasks => previousTasks.map(task =>
      task.id === id ? { ...task, title } : task,
    ))
  }

  return (
    <div className="app-shell" id="home">
      <Header taskCount={openCount} />
      <main className="main-content">
        <section className="welcome">
          <div>
            <p className="eyebrow">A SIMPLE WAY TO STAY ON TRACK</p>
            <h1>Plan your work.<br /><span>Make it happen.</span></h1>
            <p className="welcome-copy">
              Keep your everyday tasks in one place. Add what needs doing, then tick things off as you go.
            </p>
          </div>
          <div className="welcome-art" aria-hidden="true">
            <div className="art-circle circle-one" />
            <div className="art-circle circle-two" />
            <div className="art-note">
              <span>✓</span>
              <strong>Small steps.<br />Real progress.</strong>
              <small>ONE THING AT A TIME</small>
            </div>
          </div>
        </section>

        <section className="quick-add" aria-labelledby="quick-add-title">
          <div className="section-label">
            <span className="sparkle" aria-hidden="true">＋</span>
            <div>
              <h2 id="quick-add-title">Add a task</h2>
              <p>What would you like to get done?</p>
            </div>
          </div>
          <AddTaskForm onAdd={addTask} />
        </section>

        <TaskBoard
          tasks={visibleTasks}
          totalCount={tasks.length}
          filter={filter}
          onFilterChange={setFilter}
          onToggle={toggleTask}
          onDelete={deleteTask}
          onRename={renameTask}
        />

        <footer className="page-footer">TF · A small tool for getting things done</footer>
      </main>
    </div>
  )
}
