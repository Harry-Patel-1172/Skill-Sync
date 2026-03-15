import React from "react";
import { AiOutlineCloseCircle } from "react-icons/ai";
import { useTheme } from "../../../helper/ThemeContext";

export default function SearchUsers({ setIsSearch, setSearchInput }) {
    const { isDarkMode } = useTheme();

    return (
        <div className="relative flex items-center w-96">
            <input
                className={`w-full py-2 px-4 rounded-full outline-none border focus:ring-2 transition-colors duration-200
          ${isDarkMode
                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400 focus:ring-blue-500'
                        : 'bg-gray-100 border-gray-300 text-gray-900 placeholder-gray-500 focus:ring-blue-400'
                    }`}
                placeholder="Search Users.."
                onChange={(event) => setSearchInput(event.target.value)}
            />
            <AiOutlineCloseCircle
                className={`absolute right-3 cursor-pointer transition-colors duration-200
          ${isDarkMode ? 'text-gray-400 hover:text-white' : 'text-gray-500 hover:text-gray-800'}`}
                size={20}
                onClick={() => {
                    setIsSearch(false);
                    setSearchInput("");
                }}
            />
        </div>
    );
}