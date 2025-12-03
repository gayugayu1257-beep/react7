import { useState } from "react";
import TodoForm from "./Components/Todoform";
import TodoList from "./Components/TodoList";

import "./App.css";

const App = () => {
  const [tasks, setTasks] = useState([]);

  const addTask = (task) => {
    setTasks([...tasks, task]);
  };

  const deleteTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  return (
    <div className="app-container">
      <div className="todo-card">
        <h1 className="app-title">✅ To-Do List</h1>

        <TodoForm addTask={addTask} />
        <TodoList tasks={tasks} deleteTask={deleteTask} />
      </div>
    </div>
  );
};

export default App;
