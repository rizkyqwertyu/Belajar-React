import React from "react";

export function Button({ children, onClick }) {
  return (
    <button
      onClick={onClick}
      className="w-full bg-blue-600 text-white p-3 rounded-xl font-semibold hover:bg-blue-700 transition"
    >
      {children}
    </button>
  );
}
