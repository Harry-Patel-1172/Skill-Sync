import React, { useMemo, useState, useEffect } from 'react';
import { onLogout } from '../../../api/AuthAPI';
import { useNavigate, useLocation } from 'react-router-dom';
import { getCurrentUser } from '../../../api/FirestoreAPI';
import Button from '../Button/Button';
import { useTheme } from '../../../helper/ThemeContext';
import { MdDarkMode, MdOutlineLightMode } from "react-icons/md";
import { AiOutlineSetting } from "react-icons/ai";
import { AiOutlineHome } from "react-icons/ai";

export default function ProfilePopUp() {
  let navigate = useNavigate();
  const location = useLocation();
  const [currentUser, setCurrentUser] = useState({});
  const { isDarkMode, setIsDarkMode } = useTheme();
  const isAdminPage = location.pathname === "/admin";

  useMemo(() => {
    getCurrentUser(setCurrentUser);
  }, []);

  return (
    <div className={`w-52 p-3 shadow-lg rounded-lg absolute right-0 top-0 z-50 transition-all duration-200 
      ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-900 border border-gray-300'}`
    }>
      {/* User Details - Hide on admin page */}
      {!isAdminPage && (
        <>
          <p className="text-lg font-semibold">{currentUser.name}</p>
          <p className="text-sm text-gray-500">{currentUser.headline}</p>
        </>
      )}

      {/* Buttons Section */}
      <div className={`${isAdminPage ? '' : 'mt-4'} flex flex-col space-y-2`}>
        {/* Show different options based on current page */}
        {isAdminPage ? (
          // Admin page options: Home, Theme Toggle, Logout
          <>
            <button
              onClick={() => navigate("/")}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-gray-400 
                transition-all duration-200 focus:outline-none hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              <AiOutlineHome size={20} />
              Home
            </button>

            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-gray-400 
                transition-all duration-200 focus:outline-none hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {isDarkMode ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            <Button title="Logout" onClick={onLogout} />
          </>
        ) : (
          // Regular options for non-admin pages
          <>
            <Button
              title="View Profile"
              onClick={() => navigate("/profile", { state: { id: currentUser?.id, email: currentUser?.email } })}
            />

            {/* Admin Panel Button - Only Visible for Admins */}
            {currentUser.role === "admin" && (
              <button
                onClick={() => navigate("/admin")}
                className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-gray-400 
                  transition-all duration-200 focus:outline-none hover:bg-gray-200 dark:hover:bg-gray-700"
              >
                <AiOutlineSetting size={20} />
                Admin Panel
              </button>
            )}

            {/* Theme Toggle Button */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="flex items-center justify-center gap-2 w-full py-2 rounded-lg border border-gray-400 
                transition-all duration-200 focus:outline-none hover:bg-gray-200 dark:hover:bg-gray-700"
            >
              {isDarkMode ? <MdOutlineLightMode size={20} /> : <MdDarkMode size={20} />}
              {isDarkMode ? 'Light Mode' : 'Dark Mode'}
            </button>

            <Button title="Logout" onClick={onLogout} />
          </>
        )}
      </div>
    </div>
  );
}