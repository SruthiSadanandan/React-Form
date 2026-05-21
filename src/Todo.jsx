import { useState } from "react";

function Todo() {

  const [task, setTask] =
    useState("");

  const [tasks, setTasks] =
    useState([
      "Task 1",
      "Task 2",
      "Task 3"
    ]);

  const [editIndex, setEditIndex] =
    useState(null);

  // Add Task
  const addTask = () => {

    if (task.trim() === "") return;

    if (editIndex !== null) {

      const updatedTasks = [...tasks];

      updatedTasks[editIndex] = task;

      setTasks(updatedTasks);

      setEditIndex(null);

    } else {

      setTasks([...tasks, task]);

    }

    setTask("");
  };

  // Delete Task
  const deleteTask = (index) => {

    const updatedTasks =
      tasks.filter(
        (_, i) => i !== index
      );

    setTasks(updatedTasks);
  };

  // Edit Task
  const editTask = (index) => {

    setTask(tasks[index]);

    setEditIndex(index);
  };

  return (

    <div
      style={{
        width: "400px",
        margin: "50px auto",
        fontFamily: "Arial"
      }}
    >

      <h1
        style={{
          textAlign: "center"
        }}
      >
        TODO LIST
      </h1>

      <input
        type="text"
        placeholder="add item..."
        value={task}
        onChange={(e) =>
          setTask(e.target.value)
        }
        style={{
          width: "100%",
          padding: "10px",
          marginBottom: "10px",
          fontSize: "16px"
        }}
      />

      <button
        onClick={addTask}
        style={{
          padding: "10px 20px",
          marginBottom: "20px",
          cursor: "pointer"
        }}
      >
        {

          editIndex !== null
            ? "UPDATE"
            : "ADD"

        }
      </button>

      {

        tasks.map((item, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                "space-between",
              alignItems: "center",
              background: "#eee",
              padding: "10px",
              marginBottom: "10px"
            }}
          >

            <p>{item}</p>

            <div>

              <button
                onClick={() =>
                  deleteTask(index)
                }
                style={{
                  marginRight: "10px"
                }}
              >
                Delete
              </button>

              <button
                onClick={() =>
                  editTask(index)
                }
              >
                Edit
              </button>

            </div>

          </div>

        ))

      }

    </div>

  );
}

export default Todo;