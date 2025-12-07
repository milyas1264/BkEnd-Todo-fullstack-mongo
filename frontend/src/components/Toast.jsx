import React, { useEffect } from "react";
export default function Toast({ toast, onClose }) {
  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(onClose, 3000);
    return () => clearTimeout(id);
  }, [toast]);
  if (!toast) return null;
  return (
    <div className="fixed right-4 bottom-4 p-3 rounded shadow-lg bg-white dark:bg-gray-800">
      <div className="font-semibold">
        {toast.type === "error" ? "Error" : "Success"}
      </div>
      <div>{toast.msg}</div>
    </div>
  );
}
