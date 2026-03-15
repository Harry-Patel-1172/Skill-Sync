import React, { useState, useMemo } from 'react';
import { getCurrentUser } from '../api/FirestoreAPI';
import Topbar from '../Components/common/topbar/Topbar';
import Profile from '../Pages/Profile';
import { useTheme } from '../helper/ThemeContext';

export default function ProfileLayout() {
  const [currentUser, setCurrentUser] = useState({});
  const { isDarkMode } = useTheme();

  useMemo(() => {
    getCurrentUser(setCurrentUser);
  }, []);

  return (
    <div className={`min-h-screen transition-colors duration-200 
            ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
      <Topbar currentUser={currentUser} />
      <Profile currentUser={currentUser} />
    </div>
  );
}