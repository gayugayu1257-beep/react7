const TodoList = ({ tasks, deleteTask }) => {
  return (
    <ul className="todo-list">
      {tasks.map((task, index) => (
        <li className="todo-item" key={index}>
          <span>{task}</span>
          <button
            className="delete-btn"
            onClick={() => deleteTask(index)}
          >
            ❌
          </button>
        </li>
      ))}
    </ul>
  );
};

export default TodoList;
