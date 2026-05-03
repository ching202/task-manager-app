import { useState } from "react";
import "./TaskManager.css";

function TaskManager() {
  const [tasks, setTasks] = useState([]);
  const [taskTitle, setTaskTitle] = useState("");

  const addTask = () => {
    if (taskTitle.trim() === "") {
      alert("Please enter a task title.");
      return;
    }

    const newTask = {
      id: Date.now(),
      title: taskTitle,
      completed: false,
    };

    setTasks((previousTasks) => [...previousTasks, newTask]);
    setTaskTitle("");
  };

  const toggleTaskCompletion = (id) => {
    setTasks((previousTasks) =>
      previousTasks.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  return (
    <div className="task-container">
      <div className="task-card">
        <h1>Task Manager</h1>
        <p>Add tasks and mark them as completed.</p>

        <div className="input-row">
          <input
            type="text"
            placeholder="Enter a task"
            value={taskTitle}
            onChange={(event) => setTaskTitle(event.target.value)}
          />

          <button onClick={addTask}>Add Task</button>
        </div>

        <div className="task-list">
          {tasks.length === 0 ? (
            <p className="empty-message">No tasks added yet.</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-item">
                <div>
                  <h3 className={task.completed ? "completed" : ""}>
                    {task.title}
                  </h3>
                  <p>Status: {task.completed ? "Completed" : "Not Completed"}</p>
                </div>

                <button onClick={() => toggleTaskCompletion(task.id)}>
                  {task.completed ? "Mark Incomplete" : "Mark Complete"}
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default TaskManager;