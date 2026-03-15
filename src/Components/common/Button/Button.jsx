import React from "react";
import { useTheme } from "../../../helper/ThemeContext";

export default function Button({ title, onClick }) {
  const { isDarkMode } = useTheme();

  return (
    <button
      className={`w-full px-4 py-2 text-sm font-semibold rounded-lg border transition-all duration-200 
        focus:outline-none 
        ${isDarkMode
          ? "bg-gray-800 text-white border-gray-600 hover:bg-gray-700 hover:border-gray-500"
          : "bg-white text-gray-900 border-gray-300 hover:bg-gray-200 hover:border-gray-400"
        }`}
      onClick={onClick}
    >
      {title}
    </button>
  );
}
