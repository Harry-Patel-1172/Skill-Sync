import React, { useState, useEffect } from 'react';
import { fetchUsers, deleteUser, updateUserRole, deleteUserContent } from '../../api/AdminAPI'
import defaultUser from '../../assets/user.jpg';

const UsersManagement = ({ isDarkMode }) => {
    const [users, setUsers] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deleteProgress, setDeleteProgress] = useState(null);

    useEffect(() => {
        const loadUsers = async () => {
            try {
                const fetchedUsers = await fetchUsers();
                setUsers(fetchedUsers);
                setIsLoading(false);
            } catch (error) {
                console.error("Error fetching users: ", error);
                setIsLoading(false);
            }
        };

        loadUsers();
    }, []);

    const handleDeleteUser = async (userId) => {
        if (window.confirm("Are you sure you want to delete this user and all their content? This action cannot be undone.")) {
            try {
                setIsLoading(true);
                setDeleteProgress("Deleting user content...");

                await deleteUserContent(userId);

                setDeleteProgress("Deleting user account...");
                // Then delete the user
                await deleteUser(userId);

                setUsers(users.filter(user => user.id !== userId));
                setDeleteProgress(null);
                setIsLoading(false);

                alert("User and all their content have been deleted successfully.");
            } catch (error) {
                console.error("Error deleting user and content: ", error);
                setDeleteProgress(null);
                setIsLoading(false);
                alert(`Error: ${error.message || "Failed to delete user content"}`);
            }
        }
    };

    const handleToggleUserRole = async (userId, currentRole) => {
        try {
            const newRole = currentRole === 'admin' ? 'user' : 'admin';
            await updateUserRole(userId, newRole);

            setUsers(users.map(user =>
                user.id === userId ? { ...user, role: newRole } : user
            ));
        } catch (error) {
            console.error("Error updating user role: ", error);
        }
    };

    return (
        <div>
            <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Manage Users</h2>

            {isLoading ? (
                <div className="flex flex-col justify-center items-center h-64">
                    <div className={`animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 ${isDarkMode ? 'border-indigo-300' : 'border-indigo-500'}`}></div>
                    {deleteProgress && (
                        <p className={`mt-2 text-sm ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>{deleteProgress}</p>
                    )}
                </div>
            ) : (
                <>
                    {users.length === 0 ? (
                        <p className={`italic ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>No users found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className={`min-w-full divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                                <thead className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                    <tr>
                                        <th className={`px-6 py-3 text-left text-xs font-medium text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Name</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Email</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Role</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Joined</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className={`${isDarkMode ? 'bg-gray-800 divide-y divide-gray-700' : 'bg-white divide-y divide-gray-200'}`}>
                                    {users.map(user => (
                                        <tr key={user.id}>
                                            <td className="px-6 py-4 whitespace-nowrap ">
                                                <div className="flex items-center">
                                                    <div>
                                                        <img
                                                            src={user.imageLink || defaultUser}
                                                            alt="user"
                                                            className="w-12 h-12 rounded-full object-cover cursor-pointer hover:shadow-lg transition-shadow duration-200"
                                                        />
                                                    </div>
                                                    <div className="ml-4">
                                                        <div className={`text-sm font-medium  ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                                                            {user.name || 'No name'}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <div className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>{user.email}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-center">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${user.role === 'admin'
                                                    ? isDarkMode ? 'bg-purple-900 text-purple-200' : 'bg-purple-100 text-purple-800'
                                                    : isDarkMode ? 'bg-green-900 text-green-200' : 'bg-green-100 text-green-800'
                                                    }`}>
                                                    {user.role || 'user'}
                                                </span>
                                            </td>
                                            <td className={`px-6 py-4 whitespace-nowrap text-center ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                                                {user.createdAt
                                                    ? new Date(user.createdAt).toLocaleDateString()
                                                    : 'Unknown date'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium space-x-2 text-center">
                                                <button
                                                    onClick={() => handleToggleUserRole(user.id, user.role)}
                                                    className={`${isDarkMode ? 'text-indigo-400 hover:text-indigo-300' : 'text-indigo-600 hover:text-indigo-900'}`}
                                                >
                                                    {user.role === 'admin' ? 'Remove Admin' : 'Make Admin'}
                                                </button>
                                                <button
                                                    onClick={() => handleDeleteUser(user.id)}
                                                    className="text-red-600 hover:text-red-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default UsersManagement;