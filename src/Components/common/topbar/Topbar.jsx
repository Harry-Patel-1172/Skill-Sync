import React, { useState, useEffect, useRef } from "react";
import Logo from '../../../assets/logo.webp';
import defaultUser from '../../../assets/user.jpg';
import { AiOutlineHome, AiOutlineUserSwitch, AiOutlineSearch, AiOutlineMessage } from 'react-icons/ai';
import { useNavigate } from "react-router-dom";
import ProfilePopUp from "../ProfilePopUp/ProfilePopUp";
import SearchUsers from "../SearchUsers/SearchUsers";
import { getAllUsers } from "../../../api/FirestoreAPI";
import { useTheme } from "../../../helper/ThemeContext";

export default function Topbar({ currentUser }) {
  const [popupVisible, setPopupVisible] = useState(false);
  const [isSearch, setIsSearch] = useState(false);
  const [searchInput, setSearchInput] = useState('');
  const [users, setUsers] = useState([]);
  const [filteredUsers, setFilteredUsers] = useState([]);
  const { isDarkMode } = useTheme();
  const popupRef = useRef(null);
  let navigate = useNavigate();
  const goToRoute = (route) => navigate(route);

  const togglePopup = (event) => {
    event.stopPropagation();
    setPopupVisible((prev) => !prev);
  };


  const openUser = (user) => navigate('/profile', { state: { id: user.id, email: user.email } });

  const handleSearch = () => {
    if (searchInput !== '') {
      setFilteredUsers(users.filter(user =>
        Object.values(user).join('').toLowerCase().includes(searchInput.toLowerCase())
      ));
    } else {
      setFilteredUsers(users);
    }
  };

  useEffect(() => {
    const debounced = setTimeout(handleSearch, 1000);
    return () => clearTimeout(debounced);
  }, [searchInput]);

  useEffect(() => {
    getAllUsers(setUsers);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (popupRef.current && !popupRef.current.contains(event.target)) {
        setPopupVisible(false);
      }
    };

    if (popupVisible) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [popupVisible]);


  return (
    <div className={`w-full h-16 flex items-center justify-between px-5 sticky top-0 z-50 shadow-md transition-colors duration-200 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>

      {/* ProfilePopUp */}
      {popupVisible && (
        <div ref={popupRef} className="absolute right-4 top-16 z-50">
          <ProfilePopUp />
        </div>
      )}

      <img src={Logo} alt="logo" className="w-14 cursor-pointer hover:scale-105 transition-transform duration-200" />

      {isSearch ? (
        <SearchUsers setIsSearch={setIsSearch} setSearchInput={setSearchInput} />
      ) : (
        <div className="flex gap-x-20">
          <AiOutlineHome size={30} className="cursor-pointer hover:text-blue-500 transition-colors duration-200" onClick={() => goToRoute("/home")} />
          <AiOutlineSearch size={30} className="cursor-pointer hover:text-blue-500 transition-colors duration-200" onClick={() => setIsSearch(true)} />
          <AiOutlineUserSwitch size={30} className="cursor-pointer hover:text-blue-500 transition-colors duration-200" onClick={() => goToRoute("/connections")} />
          <AiOutlineMessage size={30} className="cursor-pointer hover:text-blue-500 transition-colors duration-200" onClick={() => goToRoute("/chats")} />
        </div>
      )}

      {/* User Profile Image */}
      <img
        src={currentUser.imageLink || defaultUser}
        alt="user"
        className="w-12 h-12 rounded-full object-cover cursor-pointer hover:shadow-lg transition-shadow duration-200"
        onClick={(e) => togglePopup(e)} // Pass event
      />


      {/* Search Results - Updated for dark/light theme */}
      {searchInput.length > 0 && (
        <div className={`absolute left-1/2 transform -translate-x-1/2 top-16 w-1/2 max-h-72 overflow-y-auto shadow-lg rounded-md border z-50 transition-colors duration-200 scrollbar-hidden
          ${isDarkMode
            ? 'bg-gray-800 border-gray-700 text-white'
            : 'bg-white border-gray-300 text-gray-900'
          }`}>
          {filteredUsers.length === 0 ? (
            <div className={`p-4 text-center transition-colors duration-200
              ${isDarkMode ? 'text-gray-400' : 'text-gray-500'}`}>
              No Result Found
            </div>
          ) : (
            filteredUsers.map(user => (
              <div
                key={user.id}
                className={`flex items-center gap-3 p-3 cursor-pointer transition-colors duration-200
                  ${isDarkMode
                    ? 'hover:bg-gray-700'
                    : 'hover:bg-gray-100'
                  }`}
                onClick={() => openUser(user)}
              >
                <img
                  src={user.imageLink || defaultUser}
                  className="w-10 h-10 rounded-full object-cover"
                  alt="user"
                />
                <p className={`transition-colors duration-200
                  ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                  {user.name}
                </p>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}