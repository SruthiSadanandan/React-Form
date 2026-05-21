import { useState } from "react";

function Task() {

  const [tasks, setTasks] = useState([
    { name: "Task 1", status: "done" },
    { name: "Task 2", status: "not done" },
    { name: "Task 3", status: "done" }
  ]);

  const toggleStatus = (index) => {

    const updatedTasks = tasks.map((task, i) => {

      if (i === index) {

        return {
          ...task,
          status:
            task.status === "done"
              ? "not done"
              : "done"
        };
      }

      return task;
    });

    setTasks(updatedTasks);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h1> Task Management</h1>

      {
        tasks.map((task, index) => (
          <div
            key={index}
            style={{
              padding: "10px",
              marginBottom: "10px",
              width: "300px"
            }}
          >
            <h3>{task.name}</h3>

            <p>Status: {task.status}</p>

            <button
              onClick={() => toggleStatus(index)}
            >
              Toggle Status
            </button>
          </div>
        ))
      }
    </div>
  );
}

export default Task;