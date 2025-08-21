import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import 'bootstrap/dist/css/bootstrap.min.css';
function App() {
   const [task, setTask] = useState("");
  const [tasks, setTasks] = useState([]);

  const handleAdd = () => {
    if (task.trim()) {
      setTasks([...tasks, { id: Date.now(), text: task }]);
      setTask("");
    }
  };
  const handleDelete = (id) => {
    setTasks(tasks.filter((t) => t.id !== id));
  }
  return (
    <div>
      <div className="container">
        <div className="input-group mb-3">
          <input type="text" className="form-control" placeholder="Enter task..." value={task} onChange={(e) => setTask(e.target.value)}/>
          <button className="btn btn-primary" onClick={handleAdd}> Add Task</button>
        </div>

        <ul className="list-group">
          {tasks.map((t) => (
            <li key={t.id} className="list-group-item d-flex justify-content-between align-items-center">
              {t.text}
              <button className="btn btn-danger btn-sm" onClick={() => handleDelete(t.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
