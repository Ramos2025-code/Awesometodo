import { useEffect, useState } from "react";
import Todo from "./Todo";

export default function App() {
  const [todos, setTodos] = useState([]);
  const [content, setContent] = useState("");

  useEffect(() => {
    const getTodos = async () => {
      const res = await fetch("/api/todos");
      const json = await res.json();

      setTodos(Array.isArray(json) ? json : []);
    };

    getTodos();
  }, []);

  const createNewTodo = async (e) => {
    e.preventDefault();

    const trimmedContent = content.trim();

    if (!trimmedContent) {
      return;
    }

    const res = await fetch("/api/todos", {
      method: "POST",
      body: JSON.stringify({ todo: trimmedContent }),
      headers: {
        "Content-Type": "application/json",
      },
    });

    const newTodo = await res.json();

    if (res.ok && newTodo?._id) {
      setContent("");
      setTodos((currentTodos) => [...currentTodos, newTodo]);
    }
  };

  return (
    <main className="container">
      <h1 className="title">Awesome Todos</h1>
      <form className="form" onSubmit={createNewTodo}>
        <input
          type="text"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Enter a new todo..."
          className="form__input"
          required
        />
        <button type="submit" className="form__button">
          Create Todo
        </button>
      </form>

      <div className="todos">
        {todos.length > 0 &&
          todos.map((todo) => (
            <Todo todo={todo} setTodos={setTodos} key={todo._id} />
          ))}
      </div>
    </main>
  );
}
