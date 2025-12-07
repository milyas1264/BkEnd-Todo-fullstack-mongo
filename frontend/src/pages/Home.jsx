import React, { useEffect, useState } from "react";
import { getTodos, createTodo, updateTodo, deleteTodo } from "../services/api";
import TodoList from "../components/TodoList";
import SearchBar from "../components/SearchBar";
import StatsFooter from "../components/StatsFooter";
import Toast from "../components/Toast";

export default function Home() {
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [filter, setFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [toast, setToast] = useState(null);

  useEffect(() => {
    fetchTodos();
  }, []);

  async function fetchTodos() {
    setLoading(true);
    setError(null);
    try {
      const res = await getTodos();
      setTodos(res.data);
    } catch {
      setError("Could not load todos");
    } finally {
      setLoading(false);
    }
  }

  async function handleAdd(title, resetInput) {
    try {
      setLoading(true);
      const res = await createTodo({ title });
      setTodos((prev) => [res.data, ...prev]);
      setToast({ type: "success", msg: "Todo added" });
      resetInput();
    } catch (err) {
      setToast({
        type: "error",
        msg: err?.response?.data?.error || "Add failed",
      });
    } finally {
      setLoading(false);
    }
  }

  async function handleToggle(id, completed) {
    try {
      await updateTodo(id, { completed });
      setTodos((prev) =>
        prev.map((t) => (t._id === id ? { ...t, completed } : t))
      );
    } catch {
      setToast({ type: "error", msg: "Update failed" });
    }
  }

  async function handleEdit(id, title) {
    try {
      await updateTodo(id, { title });
      setTodos((prev) => prev.map((t) => (t._id === id ? { ...t, title } : t)));
      setToast({ type: "success", msg: "Todo updated" });
    } catch {
      setToast({ type: "error", msg: "Update failed" });
    }
  }

  async function handleDelete(id) {
    try {
      await deleteTodo(id);
      setTodos((prev) => prev.filter((t) => t._id !== id));
      setToast({ type: "success", msg: "Todo deleted" });
    } catch {
      setToast({ type: "error", msg: "Delete failed" });
    }
  }

  const filtered = todos
    .filter((t) => {
      if (filter === "active") return !t.completed;
      if (filter === "completed") return t.completed;
      return true;
    })
    .filter((t) => t.title.toLowerCase().includes(query.toLowerCase()));

  return (
    <div>
      <SearchBar
        onAdd={handleAdd}
        onSearch={setQuery}
        onFilter={setFilter}
        filter={filter}
        loading={loading}
      />
      {loading && <div className="py-4">Loading...</div>}
      {error && <div className="text-red-500">{error}</div>}
      <TodoList
        todos={filtered}
        onToggle={handleToggle}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
      <StatsFooter
        total={todos.length}
        completed={todos.filter((t) => t.completed).length}
        active={todos.filter((t) => !t.completed).length}
        setFilter={setFilter}
      />
      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}
