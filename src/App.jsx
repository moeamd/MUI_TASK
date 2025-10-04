import './App.css'
import ProductCard from './components/ProductCard'
import TaskApp from './components/TaskApp'

function App() {
  return (
    <div className="app-wrapper">
      <div className="app-card">
        <ProductCard />
      </div>
      <div className="app-task">
        <TaskApp />
      </div>
    </div>
  )
}

export default App
