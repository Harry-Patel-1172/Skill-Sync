import React, { useState, useMemo } from 'react';
import PostsCard from '../PostsCard/PostsCard';
import { postStatus, getStatus, updatePost } from '../../../api/FirestoreAPI';
import { getCurrentTimeStamp } from '../../../helper/useMoment';
import { getUniqueID } from '../../../helper/getUniqueId';
import ModalComponent from '../Modal/Modal';
import { uploadPostImage } from '../../../api/ImageUpload';
import user from '../../../assets/user.jpg';
import { useTheme } from '../../../helper/ThemeContext';

export default function PostUpdate({ currentUser }) {
  let userEmail = localStorage.getItem('userEmail');
  const { isDarkMode } = useTheme(); // Get theme mode
  const [modalOpen, setModalOpen] = useState(false);
  const [status, setStatus] = useState("");
  const [currentPost, setCurrentPost] = useState({});
  const [allStatuses, setAllStatus] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [postImage, setPostImage] = useState('');

  const sendStatus = async () => {
    let object = {
      status,
      timeStamp: getCurrentTimeStamp("LLL"),
      userEmail,
      userName: currentUser.name,
      postID: getUniqueID(),
      userID: currentUser.id,
      postImage,
    };
    await postStatus(object);
    setModalOpen(false);
    setStatus("");
    setIsEdit(false);
  };

  const getEditData = (posts) => {
    setModalOpen(true);
    setStatus(posts?.status);
    setCurrentPost(posts);
    setIsEdit(true);
  };

  const updateStatus = () => {
    updatePost(currentPost.id, status, postImage);
    setModalOpen(false);
  };

  useMemo(() => {
    getStatus(setAllStatus);
  }, []);

  return (
    <div className={`flex flex-col items-center justify-center p-5 transition-colors duration-200 ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>

      <div className={`w-full max-w-2xl p-6 rounded-lg shadow-lg text-center transition-all duration-300 ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"} border`}>
        <img
          src={currentUser.imageLink || user}
          alt="User"
          className="w-24 h-24 rounded-full object-cover mx-auto shadow-md border-4 transition-transform duration-300 hover:scale-105"
        />
        <h2 className="mt-3 font-semibold text-lg">{currentUser.name}</h2>
        <p className="text-gray-400">{currentUser.headline}</p>
      </div>

      {/* Post Update */}
      <div className={`w-full max-w-2xl mt-6 p-4 flex items-center space-x-4 rounded-lg shadow-md transition-all duration-300 ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"} border`}>
        <img
          src={currentUser.imageLink || user}
          alt="User"
          className="w-12 h-12 rounded-full object-cover"
        />
        <button
          className={`w-full py-3 px-4 text-left rounded-3xl transition-all duration-300 ${isDarkMode ? "bg-gray-700 text-gray-300 hover:bg-gray-600" : "bg-gray-200 text-gray-700 hover:bg-gray-300"}`}
          onClick={() => {
            setModalOpen(true);
            setIsEdit(false);
          }}
        >
          Start a post
        </button>
      </div>

      {/* Modal Component */}
      <ModalComponent
        setStatus={setStatus}
        modalOpen={modalOpen}
        status={status}
        setModalOpen={setModalOpen}
        sendStatus={sendStatus}
        isEdit={isEdit}
        updateStatus={updateStatus}
        uploadPostImage={uploadPostImage}
        postImage={postImage}
        setPostImage={setPostImage}
        currentPost={currentPost}
        setCurrentPost={setCurrentPost}
      />

      {/* Posts Section */}
      <div className="w-full max-w-2xl mt-6">
        {allStatuses.map((posts) => (
          <PostsCard key={posts.id} posts={posts} getEditData={getEditData} />
        ))}
      </div>

    </div>
  );
}
