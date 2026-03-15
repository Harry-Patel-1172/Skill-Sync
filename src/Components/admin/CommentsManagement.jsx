import React, { useState, useEffect } from 'react';
import { fetchAllComments, deleteComment } from '../../api/AdminAPI';

const CommentsManagement = ({ isDarkMode }) => {
    const [comments, setComments] = useState([]);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const loadComments = async () => {
            try {
                const fetchedComments = await fetchAllComments();
                setComments(fetchedComments);
                setIsLoading(false);
                console.log(fetchedComments);
            } catch (error) {
                console.error("Error fetching comments: ", error);
                setIsLoading(false);
            }
        };

        loadComments();
    }, []);

    const handleDeleteComment = async (commentId) => {
        if (window.confirm("Are you sure you want to delete this comment?")) {
            try {
                setIsLoading(true);
                await deleteComment(commentId);
                setComments(comments.filter(comment => comment.id !== commentId));
                setIsLoading(false);
            } catch (error) {
                console.error("Error deleting comment: ", error);
                setIsLoading(false);
            }
        }
    };

    const stripHtml = (html) => {
        if (!html) return "-- -- --";
        const doc = new DOMParser().parseFromString(html, "text/html");
        return doc.body.textContent || "-";
    };

    return (
        <div>
            <h2 className={`text-xl font-semibold mb-4 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>Manage Comments</h2>

            {isLoading ? (
                <div className="flex justify-center items-center h-64">
                    <div className={`animate-spin rounded-full h-8 w-8 border-t-2 border-b-2 ${isDarkMode ? 'border-indigo-300' : 'border-indigo-500'}`}></div>
                </div>
            ) : (
                <>
                    {comments.length === 0 ? (
                        <p className={`italic ${isDarkMode ? 'text-gray-300' : 'text-gray-500'}`}>No comments found.</p>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className={`min-w-full divide-y ${isDarkMode ? 'divide-gray-700' : 'divide-gray-200'}`}>
                                <thead className={`${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>
                                    <tr>
                                        <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Content</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Author</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Post</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Date</th>
                                        <th className={`px-6 py-3 text-left text-xs font-medium ${isDarkMode ? 'text-gray-200' : 'text-gray-500'} uppercase tracking-wider`}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody className={`${isDarkMode ? 'bg-gray-800 divide-y divide-gray-700' : 'bg-white divide-y divide-gray-200'}`}>
                                    {comments.map(comment => (
                                        <tr key={comment.id}>
                                            <td className="px-6 py-4">
                                                <div className={`text-sm ${isDarkMode ? 'text-gray-200' : 'text-gray-900'} max-w-xs truncate`}>{comment.comment}</div>
                                            </td>
                                            <td className={`px-6 py-4 whitespace-nowrap ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                                                {comment.name || 'Anonymous'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap flex justify-center items-center">
                                                {comment.postImage ?
                                                    <img src={comment.postImage} alt="Loading..." className='w-24' /> :
                                                    stripHtml(comment.postStatus)
                                                }
                                            </td>
                                            <td className={`px-6 py-4 whitespace-nowrap ${isDarkMode ? 'text-gray-200' : 'text-gray-900'}`}>
                                                {comment.timeStamp || 'Unknown date'}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                                <button
                                                    onClick={() => handleDeleteComment(comment.id)}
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

export default CommentsManagement;