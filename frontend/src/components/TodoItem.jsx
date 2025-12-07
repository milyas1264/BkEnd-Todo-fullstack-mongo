import React, { useState } from "react";
export default function TodoItem({ todo, onToggle, onEdit, onDelete }) {
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(todo.title);
  function save() {
    if (!text.trim()) return alert("Todo title khali nahin ho sakta");
    onEdit(todo._id, text.trim());
    setEditing(false);
  }
  return (
    <li className="flex items-center justify-between p-3 bg-white dark:bg-gray-800 rounded shadow-sm">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          checked={todo.completed}
          onChange={(e) => onToggle(todo._id, e.target.checked)}
        />
        {editing ? (
          <input
            className="p-1 rounded border"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
        ) : (
          <span
            className={`${todo.completed ? "line-through text-gray-400" : ""}`}
          >
            {todo.title}
          </span>
        )}
      </div>
      <div className="flex gap-2">
        {editing ? (
          <>
            <button onClick={save} className="px-2 py-1 border rounded">
              Save
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setText(todo.title);
              }}
              className="px-2 py-1 border rounded"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setEditing(true)}
              className="px-2 py-1 border rounded"
            >
              Edit
            </button>
            <button
              onClick={() => onDelete(todo._id)}
              className="px-2 py-1 border rounded text-red-500"
            >
              Delete
            </button>
          </>
        )}
      </div>
    </li>
  );
}
