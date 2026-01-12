import { useState, useEffect } from "react";
import './MainBody.css';

export function MainBody(){
  const [ tododata, setTododata] = useState("");
  const [ todos, setTodos ] = useState([]);
  const [ loading, setLoading ] = useState(true);
  const [ error, setError ] = useState(null);

  // Fetch todos from backend on mount
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/todos");
      if (!response.ok) {
        throw new Error(`API error: ${response.status}`);
      }
      const data = await response.json();
      setTodos(data);
      setError(null);
    } catch (err) {
      console.error("Error fetching todos:", err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const addTodo = async () => {
    if (!tododata.trim()) return;

    try {
      const response = await fetch("/api/todos", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          title: tododata,
          description: "",
          completed: false,
        }),
      });

      if (!response.ok) {
        throw new Error(`Failed to add todo: ${response.status}`);
      }

      const newTodo = await response.json();
      setTodos([...todos, newTodo]);
      setTododata("");
      setError(null);
    } catch (err) {
      console.error("Error adding todo:", err);
      setError(err.message);
    }
  };

  const toggleTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}/toggle`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to toggle todo: ${response.status}`);
      }

      const updatedTodo = await response.json();
      setTodos(todos.map(todo => todo.id === id ? updatedTodo : todo));
      setError(null);
    } catch (err) {
      console.error("Error toggling todo:", err);
      setError(err.message);
    }
  };

  const deleteTodo = async (id) => {
    try {
      const response = await fetch(`/api/todos/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error(`Failed to delete todo: ${response.status}`);
      }

      setTodos(todos.filter(todo => todo.id !== id));
      setError(null);
    } catch (err) {
      console.error("Error deleting todo:", err);
      setError(err.message);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      addTodo();
    }
  };

  return (
    <>
      <div className="main-div">
        <input 
          type="text" 
          placeholder="Enter the task" 
          className="input-box"
          value={tododata}
          onChange={(e) => setTododata(e.target.value)}
          onKeyPress={handleKeyPress}
        />
        <button className="submit-btn" onClick={addTodo}>+ Add</button>
      </div>

      {error && (
        <div style={{ color: "red", padding: "10px", textAlign: "center" }}>
          ⚠️ Error: {error}
        </div>
      )}

      {loading ? (
        <div style={{ textAlign: "center", padding: "20px" }}>Loading todos...</div>
      ) : (
        <div style={{ padding: "20px" }}>
          {todos.length === 0 ? (
            <p style={{ textAlign: "center", color: "#999" }}>No todos yet. Add one to get started!</p>
          ) : (
            <ul style={{ listStyle: "none", padding: 0 }}>
              {todos.map((todo) => (
                <li 
                  key={todo.id}
                  style={{
                    padding: "10px",
                    margin: "8px 0",
                    borderRadius: "4px",
                    backgroundColor: "#f0f0f0",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    textDecoration: todo.completed ? "line-through" : "none",
                    opacity: todo.completed ? 0.6 : 1,
                  }}
                >
                  <div style={{ cursor: "pointer" }} onClick={() => toggleTodo(todo.id)}>
                    [{todo.completed ? "✓" : " "}] {todo.title}
                  </div>
                  <button 
                    onClick={() => deleteTodo(todo.id)}
                    style={{
                      padding: "5px 10px",
                      backgroundColor: "#ff4444",
                      color: "white",
                      border: "none",
                      borderRadius: "4px",
                      cursor: "pointer",
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </>
  )
}




