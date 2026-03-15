import React, { useEffect, useState } from "react";
import { getConnections } from "../../../api/FirestoreAPI";
import { useNavigate } from "react-router-dom";
import defaultUser from "../../../assets/user.jpg";
import { useTheme } from "../../../helper/ThemeContext";

export default function ConnectedUsers({ user }) {
  let navigate = useNavigate();
  const [isConnected, setIsConnected] = useState(false);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    getConnections(user.id, setIsConnected);
  }, [user.id]);

  return isConnected ? null : (
    <div
      className={`p-6 rounded-lg shadow-md transition-all duration-300 cursor-pointer flex flex-col items-center 
        ${isDarkMode
          ? "bg-gray-800 border border-gray-700 text-white hover:bg-gray-700"
          : "bg-white border border-gray-300 text-gray-900 hover:bg-gray-50"
        }`}
      onClick={() => navigate("/profile", { state: { id: user.id, email: user.email } })}
    >
      <img
        src={user.imageLink || defaultUser}
        alt={user.name}
        className="w-20 h-20 rounded-full object-cover mb-3 transition-transform duration-300 hover:scale-105"
      />
      <p className={`text-lg font-semibold transition-colors duration-200
          ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
        {user.name}
      </p>
      <p className={`text-sm transition-colors duration-200
          ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
        {user.headline}
      </p>

      <p className={`mt-2 text-sm transition-colors duration-200
          ${isDarkMode ? 'text-blue-400' : 'text-blue-600'}`}>
        View Profile
      </p>
    </div>
  );
}