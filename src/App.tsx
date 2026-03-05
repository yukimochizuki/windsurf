import { useState } from 'react'
import './App.css'
import { useLocalStorage } from './hooks/useLocalStorage'

type Todo = {
  id: string
  title: string
  completed: boolean
  createdAt: number
}

function App() {
  const [title, setTitle] = useState('')
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos:v1', [])
  const [touched, setTouched] = useState(false)

  const remainingCount = todos.filter((t) => !t.completed).length

  const trimmedTitle = title.trim()
  const canSubmit = trimmedTitle.length > 0

  const addTodo = () => {
    setTouched(true)
    if (!canSubmit) return

    const now = Date.now()
    const newTodo: Todo = {
      id:
        typeof crypto !== 'undefined' && 'randomUUID' in crypto
          ? crypto.randomUUID()
          : String(now),
      title: trimmedTitle,
      completed: false,
      createdAt: now,
    }

    setTodos((prev) => [newTodo, ...prev])
    setTitle('')
    setTouched(false)
  }

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((t) => (t.id === id ? { ...t, completed: !t.completed } : t)),
    )
  }

  const deleteTodo = (id: string) => {
    setTodos((prev) => prev.filter((t) => t.id !== id))
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-2xl">
        <header>
          <h1 className="text-center text-4xl font-bold tracking-tight">
            ToDo
          </h1>
          <p className="mt-2 text-center text-sm text-slate-400">
            Add, complete, and delete tasks.
          </p>
          <p className="mt-2 text-center text-xs text-slate-500">
            {remainingCount} remaining
          </p>
        </header>

        <section className="mt-8 rounded-xl bg-slate-900/60 p-6 shadow">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <label className="sr-only" htmlFor="todo-title">
              New todo
            </label>
            <input
              id="todo-title"
              className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="What do you need to do?"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onBlur={() => setTouched(true)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') addTodo()
              }}
            />
            <button
              type="button"
              className="rounded-lg bg-indigo-600 px-4 py-2 font-medium text-white hover:bg-indigo-500 disabled:cursor-not-allowed disabled:opacity-50"
              onClick={addTodo}
              disabled={!canSubmit}
            >
              Add
            </button>
          </div>
          {touched && !canSubmit ? (
            <p className="mt-2 text-sm text-rose-300">Title is required.</p>
          ) : null}

          <div className="mt-6">
            {todos.length === 0 ? (
              <p className="text-sm text-slate-400">No todos yet.</p>
            ) : (
              <ul className="divide-y divide-slate-800">
                {todos.map((todo) => (
                  <li key={todo.id} className="flex items-center gap-3 py-3">
                    <input
                      aria-label={`Toggle ${todo.title}`}
                      type="checkbox"
                      className="h-4 w-4 accent-indigo-500"
                      checked={todo.completed}
                      onChange={() => toggleTodo(todo.id)}
                    />
                    <span
                      className={
                        todo.completed
                          ? 'flex-1 text-slate-400 line-through'
                          : 'flex-1'
                      }
                    >
                      {todo.title}
                    </span>
                    <button
                      type="button"
                      className="rounded-lg border border-slate-700 px-3 py-1.5 text-sm text-slate-200 hover:bg-slate-800"
                      onClick={() => deleteTodo(todo.id)}
                    >
                      Delete
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <p className="mt-6 text-center text-xs text-slate-500">
            Saved locally in your browser.
          </p>
        </section>
      </div>
    </div>
  )
}

export default App
