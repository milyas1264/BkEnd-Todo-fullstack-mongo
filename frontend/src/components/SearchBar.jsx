import React, { useState } from "react";
export default function SearchBar({
  onAdd,
  onSearch,
  onFilter,
  filter,
  loading,
}) {
  const [text, setText] = useState("");
  function submit(e) {
    e.preventDefault();
    if (!text.trim()) return alert("Todo empty nahin ho sakta");
    onAdd(text, () => setText(""));
  }
  return (
    <div className="mb-4 bg-slate-400 p-4 rounded">
      <form onSubmit={submit} className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Add todo..."
          className="flex-1 p-2 rounded border text-green-950"
        />
        <button
          disabled={loading}
          className="px-4 py-2 bg-blue-600 text-white rounded"
        >
          Add
        </button>
      </form>
      <div className="flex gap-2 mt-2 items-center">
        <input
          onChange={(e) => onSearch(e.target.value)}
          placeholder="Search..."
          className="flex-1 p-2 rounded border text-green-950"
        />
        <div className="flex gap-1">
          <button
            onClick={() => onFilter("all")}
            className={`px-3 py-1 rounded ${
              filter === "all" ? "bg-blue-600 text-white" : "border"
            }`}
          >
            All
          </button>
          <button
            onClick={() => onFilter("active")}
            className={`px-3 py-1 rounded ${
              filter === "active" ? "bg-blue-600 text-white" : "border"
            }`}
          >
            Active
          </button>
          <button
            onClick={() => onFilter("completed")}
            className={`px-3 py-1 rounded ${
              filter === "completed" ? "bg-blue-600 text-white" : "border"
            }`}
          >
            Completed
          </button>
        </div>
      </div>
    </div>
  );
}
