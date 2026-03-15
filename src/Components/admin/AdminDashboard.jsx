import React, { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAuth } from 'firebase/auth';
import PostsManagement from './PostsManagement';
import CommentsManagement from './CommentsManagement';
import UsersManagement from './UsersManagement';
import SettingsPanel from './SettingsPanel';
import { getCurrentUser } from '../../api/FirestoreAPI';
import defaultUser from '../../assets/user.jpg';
import ProfilePopUp from '../common/ProfilePopUp/ProfilePopUp';
import { useTheme } from '../../helper/ThemeContext';

const AdminDashboard = () => {
    const [currentUser, setCurrentUser] = useState({});
    const [activeTab, setActiveTab] = useState('posts');
    const [isLoading, setIsLoading] = useState(false);
    const [popupVisible, setPopupVisible] = useState(false);
    const { isDarkMode } = useTheme();
    const auth = getAuth();
    const navigate = useNavigate();
    const popupRef = useRef(null);

    useEffect(() => {
        getCurrentUser(setCurrentUser);
    }, []);

    const togglePopup = (event) => {
        event.stopPropagation();
        setPopupVisible((prev) => !prev);
    };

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
        <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900' : 'bg-gray-100'}`}>
            <header className={`${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-black'} shadow relative`}>
                <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                    <h1 className="text-xl font-bold">Admin Dashboard</h1>
                    <div className="relative">
                        <img
                            src={currentUser.imageLink || defaultUser}
                            alt="user"
                            className="w-12 h-12 rounded-full object-cover cursor-pointer hover:shadow-lg transition-shadow duration-200"
                            onClick={togglePopup}
                        />

                        {popupVisible && (
                            <div ref={popupRef} className="absolute right-0 mt-2">
                                <ProfilePopUp />
                            </div>
                        )}
                    </div>
                </div>
            </header>

            <div className="container mx-auto px-4 py-6">
                <div className="flex flex-col md:flex-row gap-6">
                    <div className={`w-full md:w-64 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white'} shadow rounded`}>
                        <nav className="p-4">
                            <ul>
                                <li className="mb-2">
                                    <button
                                        onClick={() => setActiveTab('posts')}
                                        className={`w-full text-left px-4 py-2 rounded ${activeTab === 'posts'
                                            ? isDarkMode
                                                ? 'bg-indigo-900 text-indigo-200'
                                                : 'bg-indigo-100 text-indigo-700'
                                            : isDarkMode
                                                ? 'hover:bg-gray-700'
                                                : 'hover:bg-gray-100'
                                            }`}
                                    >
                                        Posts
                                    </button>
                                </li>
                                <li className="mb-2">
                                    <button
                                        onClick={() => setActiveTab('comments')}
                                        className={`w-full text-left px-4 py-2 rounded ${activeTab === 'comments'
                                            ? isDarkMode
                                                ? 'bg-indigo-900 text-indigo-200'
                                                : 'bg-indigo-100 text-indigo-700'
                                            : isDarkMode
                                                ? 'hover:bg-gray-700'
                                                : 'hover:bg-gray-100'
                                            }`}
                                    >
                                        Comments
                                    </button>
                                </li>
                                <li className="mb-2">
                                    <button
                                        onClick={() => setActiveTab('users')}
                                        className={`w-full text-left px-4 py-2 rounded ${activeTab === 'users'
                                            ? isDarkMode
                                                ? 'bg-indigo-900 text-indigo-200'
                                                : 'bg-indigo-100 text-indigo-700'
                                            : isDarkMode
                                                ? 'hover:bg-gray-700'
                                                : 'hover:bg-gray-100'
                                            }`}
                                    >
                                        Users
                                    </button>
                                </li>
                                {/* Uncomment if settings are needed */}
                                {/* <li className="mb-2">
                                    <button
                                        onClick={() => setActiveTab('settings')}
                                        className={`w-full text-left px-4 py-2 rounded ${
                                            activeTab === 'settings' 
                                                ? isDarkMode 
                                                    ? 'bg-indigo-900 text-indigo-200' 
                                                    : 'bg-indigo-100 text-indigo-700'
                                                : isDarkMode 
                                                    ? 'hover:bg-gray-700' 
                                                    : 'hover:bg-gray-100'
                                        }`}
                                    >
                                        Settings
                                    </button>
                                </li> */}
                            </ul>
                        </nav>
                    </div>

                    {/* Content Area */}
                    <div className={`flex-1 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white'} shadow rounded p-6`}>
                        {isLoading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className={`animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 ${isDarkMode ? 'border-indigo-300' : 'border-indigo-500'}`}></div>
                            </div>
                        ) : (
                            <>
                                {activeTab === 'posts' && <PostsManagement isDarkMode={isDarkMode} />}
                                {activeTab === 'comments' && <CommentsManagement isDarkMode={isDarkMode} />}
                                {activeTab === 'users' && <UsersManagement isDarkMode={isDarkMode} />}
                                {activeTab === 'settings' && <SettingsPanel isDarkMode={isDarkMode} />}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;