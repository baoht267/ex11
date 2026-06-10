import Calculator from './components/Calculator'
import SearchFilter from './components/SearchFilter'
import TodoList from './components/TodoList'
import './styles/App.css'
import './styles/Shared.css'

function App() {
  return (
    <main className="app-shell">
      <header className="app-header">
        <span className="eyebrow">Exercise 11</span>
        <h1>React Component Practice</h1>
        <p>
          A small React app with component state, form events, list rendering,
          and Array.filter().
        </p>
      </header>

      <div className="exercise-grid">
        <TodoList />
        <Calculator />
        <SearchFilter />
      </div>
    </main>
  )
}

export default App
