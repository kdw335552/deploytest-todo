import { useMemo, useState } from 'react'
import './App.css'

const emptyForm = {
  title: '',
  detail: '',
  dueDate: '',
}

function App() {
  const [todos, setTodos] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)

  const remainingCount = useMemo(
    () => todos.filter((todo) => !todo.completed).length,
    [todos],
  )

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((prev) => ({ ...prev, [name]: value }))
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    const title = form.title.trim()
    if (!title) return

    if (editingId) {
      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editingId
            ? {
                ...todo,
                title,
                detail: form.detail.trim(),
                dueDate: form.dueDate,
              }
            : todo,
        ),
      )
    } else {
      setTodos((prev) => [
        {
          id:
            typeof crypto !== 'undefined' && crypto.randomUUID
              ? crypto.randomUUID()
              : String(Date.now()),
          title,
          detail: form.detail.trim(),
          dueDate: form.dueDate,
          completed: false,
        },
        ...prev,
      ])
    }

    resetForm()
  }

  const handleDelete = (id) => {
    setTodos((prev) => prev.filter((todo) => todo.id !== id))
    if (editingId === id) {
      resetForm()
    }
  }

  const handleToggle = (id) => {
    setTodos((prev) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo,
      ),
    )
  }

  const handleEdit = (todo) => {
    setEditingId(todo.id)
    setForm({
      title: todo.title,
      detail: todo.detail,
      dueDate: todo.dueDate || '',
    })
  }

  return (
    <div className="app-shell">
      <div className="app-card">
        <header className="hero">
          <p className="eyebrow">Today&apos;s focus list</p>
          <h1>Todo Studio</h1>
          <p className="subhead">
            Capture tasks, edit them when plans change, and stay on top with a
            distraction-free layout.
          </p>
          <div className="stats-chip">
            <span>{todos.length} tasks total</span>
            <span className="stats-divider" aria-hidden="true" />
            <span>{remainingCount} pending</span>
          </div>
        </header>

        <form className="editor" onSubmit={handleSubmit}>
          <div className="editor-grid">
            <label className="field">
              <span>Title</span>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                placeholder="e.g. Prepare sprint demo"
              />
            </label>
            <label className="field">
              <span>Details</span>
              <input
                name="detail"
                value={form.detail}
                onChange={handleChange}
                placeholder="Add context, links, or next steps"
              />
            </label>
            <label className="field">
              <span>Due date</span>
              <input
                type="date"
                name="dueDate"
                value={form.dueDate}
                onChange={handleChange}
              />
            </label>
          </div>
          <div className="editor-actions">
            {editingId && (
              <button type="button" className="ghost-btn" onClick={resetForm}>
                Cancel
              </button>
            )}
            <button type="submit" className="primary-btn">
              {editingId ? 'Update task' : 'Add task'}
            </button>
          </div>
        </form>

        <section className="todo-list">
          {todos.length === 0 ? (
            <div className="empty-state">
              <p>Your plan looks wide open.</p>
              <span>Use the form above to add the first task.</span>
            </div>
          ) : (
            todos.map((todo) => (
              <article
                key={todo.id}
                className={`todo-item ${todo.completed ? 'done' : ''}`}
              >
                <div className="todo-main">
                  <label className="checkbox">
                    <input
                      type="checkbox"
                      checked={todo.completed}
                      onChange={() => handleToggle(todo.id)}
                    />
                    <span />
                  </label>
                  <div className="todo-copy">
                    <h3>{todo.title}</h3>
                    {todo.detail && <p>{todo.detail}</p>}
                  </div>
                </div>
                <div className="todo-meta">
                  {todo.dueDate && (
                    <span className="due-chip">
                      Due{' '}
                      {new Date(todo.dueDate).toLocaleDateString()}
                    </span>
                  )}
                  <div className="todo-actions">
                    <button type="button" onClick={() => handleEdit(todo)}>
                      Edit
                    </button>
                    <button
                      type="button"
                      className="ghost-btn"
                      onClick={() => handleDelete(todo.id)}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </article>
            ))
          )}
        </section>
      </div>
    </div>
  )
}

export default App
