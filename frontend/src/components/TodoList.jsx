import React from "react";
import TodoItem from "./TodoItem";
export default function TodoList({ todos, onToggle, onEdit, onDelete }) {
  if (!todos.length) return <div className="py-6">No todos found.</div>;
  return (
    <ul className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo._id}
          todo={todo}
          onToggle={onToggle}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </ul>
  );
}
