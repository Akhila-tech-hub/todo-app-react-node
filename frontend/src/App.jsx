
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import "./App.css";

const API = "/api/tasks";

const getTaskId = (task) => task._id || task.id;

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState("all");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  // Fetch tasks using Axios
  useEffect(() => {
    axios.get(API)
      .then((res) => setTasks(res.data))
      .catch(() =>
        setError("Cannot connect to backend. Start the Node.js server.")
      )
      .finally(() => setLoading(false));
  }, []);

  // Add task
  async function addTask(e) {
    e.preventDefault();

    const text = input.trim();
    if (!text) return;

    try {
      const res = await axios.post(API, { text });

      setTasks((old) => [...old, res.data]);
      setInput("");
      setError("");
    } catch {
      setError("Could not add task. Please try again.");
    }
  }

  // Complete / Undo task
  async function toggleTask(task) {
    const id = getTaskId(task);

    try {
      const res = await axios.patch(`${API}/${id}`, {
        completed: !task.completed,
      });

      setTasks((old) =>
        old.map((t) =>
          getTaskId(t) === id ? res.data : t
        )
      );

      setError("");
    } catch {
      setError("Could not update task.");
    }
  }

  // Delete task
  async function deleteTask(id) {
    try {
      await axios.delete(`${API}/${id}`);

      setTasks((old) =>
        old.filter((t) => getTaskId(t) !== id)
      );

      setError("");
    } catch {
      setError("Could not delete task.");
    }
  }

  // Filter tasks
  const shown = useMemo(
    () =>
      tasks.filter(
        (t) =>
          filter === "all" ||
          (filter === "active" && !t.completed) ||
          (filter === "completed" && t.completed)
      ),
    [tasks, filter]
  );

  const done = tasks.filter((t) => t.completed).length;
  const left = tasks.length - done;

  return (
    <main className="page">
      <nav className="nav">
        <a className="logo" href="#">
          <span>✓</span> taskflow
        </a>
        <small>A little progress every day.</small>
      </nav>

      <section className="card">
        <p className="eyebrow">YOUR PERSONAL WORKSPACE</p>

        <div className="heading">
          <div>
            <h1>My Task Manager<span>.</span></h1>
            <p>Plan your day, one task at a time.</p>
          </div>

          <div className="date">
            {new Date().toLocaleDateString("en", {
              weekday: "short",
              month: "short",
              day: "numeric",
            })}
          </div>
        </div>

        <div className="stats">
          <div>
            <b>{tasks.length}</b>
            <small>Total tasks</small>
          </div>

          <div>
            <b>{left}</b>
            <small>To do</small>
          </div>

          <div>
            <b>{done}</b>
            <small>Completed</small>
          </div>
        </div>

        <form className="add" onSubmit={addTask}>
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="What needs to get done?"
            aria-label="New task"
          />

          <button disabled={!input.trim()}>
            + Add task
          </button>
        </form>

        {error && <p className="error">{error}</p>}

        <div className="list-head">
          <h2>Task list</h2>

          <div className="filters">
            {["all", "active", "completed"].map((f) => (
              <button
                type="button"
                key={f}
                className={filter === f ? "selected" : ""}
                onClick={() => setFilter(f)}
              >
                {f[0].toUpperCase() + f.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <p className="empty">Loading tasks...</p>
        ) : shown.length === 0 ? (
          <div className="empty">
            <strong>
              {tasks.length
                ? "No tasks in this view"
                : "Your list is clear"}
            </strong>
            <span>Add a task above to get started.</span>
          </div>
        ) : (
          <ul className="tasks">
            {shown.map((t) => (
              <li
                key={getTaskId(t)}
                className={t.completed ? "task done" : "task"}
              >
                <button
                  className="check"
                  type="button"
                  onClick={() => toggleTask(t)}
                  aria-label="Toggle completion"
                >
                  {t.completed ? "✓" : ""}
                </button>

                <span>{t.text}</span>

                <button
                  className="delete"
                  type="button"
                  onClick={() => deleteTask(getTaskId(t))}
                  aria-label="Delete task"
                >
                  ×
                </button>
              </li>
            ))}
          </ul>
        )}

        <footer>
          <span>
            <i /> Created <span className="heart">♥</span> by Akhila
          </span>
          <span>React + Express | Deployed with GitHub Actions</span>
        </footer>
      </section>

      <p className="bottom">
        KEEP FOCUSED · KEEP MOVING FORWARD
      </p>
    </main>
  );
}
