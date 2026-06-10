import { useState } from 'react'
import '../styles/TodoList.css'

const initialTasks = [
  'Review React component concepts',
  'Practice useState with form inputs',
  'Build reusable UI sections',
]

function TodoList() {
  const [tasks, setTasks] = useState(initialTasks)
  const [newTask, setNewTask] = useState('')

  function handleAddTask(event) {
    event.preventDefault()
    const task = newTask.trim()

    if (!task) {
      return
    }

    setTasks((currentTasks) => [...currentTasks, task])
    setNewTask('')
  }

  function handleDeleteTask(taskIndex) {
    setTasks((currentTasks) =>
      currentTasks.filter((_, index) => index !== taskIndex),
    )
  }

  return (
    <section className="panel">
      <div className="section-heading">
        <span className="eyebrow">Exercise 1</span>
        <h2>To-do list</h2>
      </div>

      <form className="todo-form" onSubmit={handleAddTask}>
        <input
          type="text"
          value={newTask}
          onChange={(event) => setNewTask(event.target.value)}
          placeholder="Enter a new task"
          aria-label="New task"
        />
        <button type="submit">Add</button>
      </form>

      <ul className="todo-list">
        {tasks.map((task, index) => (
          <li key={`${task}-${index}`}>
            <span>{task}</span>
            <button type="button" onClick={() => handleDeleteTask(index)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TodoList
