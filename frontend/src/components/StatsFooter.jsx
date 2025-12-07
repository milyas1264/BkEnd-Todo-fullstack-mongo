import React from "react";
export default function StatsFooter({ total, completed, active, setFilter }) {
  return (
    <div className="mt-4 p-3 bg-white dark:bg-gray-800 rounded flex justify-between items-center">
      <div>
        Total: {total} | Completed: {completed} | Active: {active}
      </div>
      <div className="flex gap-2">
        <button
          onClick={() => setFilter("all")}
          className="px-2 py-1 border rounded"
        >
          All
        </button>
        <button
          onClick={() => setFilter("active")}
          className="px-2 py-1 border rounded"
        >
          Active
        </button>
        <button
          onClick={() => setFilter("completed")}
          className="px-2 py-1 border rounded"
        >
          Completed
        </button>
      </div>
    </div>
  );
}
