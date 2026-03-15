import React, { useMemo, useState, useEffect } from 'react';
import { Button, Modal } from 'antd';
import { useNavigate } from 'react-router-dom';
import LikeButton from '../LikeButton/LikeButton';
import { getCurrentUser, getAllUsers, deletePost, getConnections } from '../../../api/FirestoreAPI';
import { BsPencil, BsTrash } from 'react-icons/bs';
import user from '../../../assets/user.jpg';
import { useTheme } from '../../../helper/ThemeContext';

export default function PostCard({ posts, id, getEditData }) {
  let navigate = useNavigate();
  const [currentUser, setCurrentUser] = useState({});
  const [allUsers, setAllUsers] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [imageModal, setImageModal] = useState(false);
  const { isDarkMode } = useTheme();

  useMemo(() => {
    getCurrentUser(setCurrentUser);
    getAllUsers(setAllUsers);
  }, []);

  useEffect(() => {
    getConnections(currentUser.id, posts.userID, setIsConnected);
  }, [currentUser.id, posts.userID]);

  return isConnected || currentUser.id === posts.userID ? (
    <div
      className={`mt-6 border rounded-lg p-4 relative transition-all duration-200 
      ${isDarkMode ? 'bg-gray-800 border-gray-700 text-white' : 'bg-white border-gray-300 text-gray-900'}`}
    >
      <div className="flex items-center">
        <img
          alt="profile"
          className="w-12 h-12 rounded-full object-cover"
          src={
            allUsers.filter((item) => item.id === posts.userID).map((item) => item.imageLink)[0] || user
          }
        />
        <div className="ml-3">
          <p
            className="text-lg font-semibold cursor-pointer hover:underline"
            onClick={() =>
              navigate('/profile', { state: { id: posts?.userID, email: posts.userEmail } })
            }
          >
            {allUsers.find((user) => user.id === posts.userID)?.name || 'Unknown User'}
          </p>
          <p className="text-sm text-gray-500">{allUsers.find((user) => user.id === posts.userID)?.headline}</p>
          <p className="text-xs text-gray-400">{posts.timeStamp}</p>
        </div>
        {currentUser.id === posts.userID && (
          <div className="absolute top-3 right-3 flex gap-2">
            <BsPencil
              size={20}
              className="cursor-pointer text-gray-500 hover:text-gray-700 dark:hover:text-gray-300"
              onClick={() => getEditData(posts)}
            />
            <BsTrash
              size={20}
              className="cursor-pointer text-red-500 hover:text-red-700"
              onClick={() => deletePost(posts.id)}
            />
          </div>
        )}
      </div>

      {posts.postImage && (
        <img
          src={posts.postImage}
          onClick={() => setImageModal(true)}
          className="w-full mt-4 cursor-pointer rounded-lg object-cover"
          alt="post"
        />
      )}

      <p className="mt-2 text-sm" dangerouslySetInnerHTML={{ __html: posts.status }}></p>
      <LikeButton userID={currentUser?.id} postID={posts.id} currentUser={currentUser} allUsers={allUsers} />

      <Modal centered open={imageModal} onOk={() => setImageModal(false)} onCancel={() => setImageModal(false)} footer={[]}>
        <img src={posts.postImage} className="w-full" alt="post" />
      </Modal>
    </div>
  ) : null;
}