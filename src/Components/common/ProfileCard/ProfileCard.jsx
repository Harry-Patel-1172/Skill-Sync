import React, { useState, useMemo, useEffect, useRef } from 'react';
import { HiOutlinePencil } from 'react-icons/hi';
import { addConnection, deleteConnection, getConnections, getFollowersCount, getFollowingCount } from '../../../api/FirestoreAPI';
import { getSingleStatus, getSingleUser } from '../../../api/FirestoreAPI';
import PostsCard from '../PostsCard/PostsCard';
import { useLocation } from 'react-router-dom';
import { uploadImage as uploadImageAPI } from "../../../api/ImageUpload";
import FileUploadModal from '../FileUploadModal/FileUploadModal';
import ProfileEdit from '../ProfileEdit/ProfileEdit';
import defaultUser from '../../../assets/user.jpg';
import { useTheme } from '../../../helper/ThemeContext';

export default function ProfileCard({ currentUser }) {
  let location = useLocation();
  const [allStatuses, setAllStatus] = useState([]);
  const [currentProfile, setCurrentProfile] = useState({});
  const [currentImage, setCurrentImage] = useState({});
  const [progress, setProgress] = useState(0);
  const [modalOpen, setModalOpen] = useState(false);
  const [showEdit, setShowEdit] = useState(false);
  const [isConnected, setIsConnected] = useState(false);
  const [followersCount, setFollowersCount] = useState(0);
  const [followingCount, setFollowingCount] = useState(0);
  const { isDarkMode } = useTheme();

  useEffect(() => {
    getConnections(currentUser.id, location?.state?.id, setIsConnected);
    getFollowersCount(currentProfile, setFollowersCount);
    getFollowingCount(currentProfile, setFollowingCount);
  }, [currentUser.id, location?.state?.id, currentProfile]);

  const getImage = (event) => {
    setCurrentImage(event.target.files[0]);
  };

  const follow = (id) => {
    if (!isConnected) {
      addConnection(currentUser.id, id);
    }
  };

  const unfollow = (id) => {
    if (isConnected) {
      deleteConnection(currentUser.id, id);
    }
  };

  const uploadImage = () => {
    uploadImageAPI(
      currentImage,
      currentUser.id,
      setModalOpen,
      setProgress,
      setCurrentImage
    );
  };

  const handleEdit = () => {
    setShowEdit(!showEdit);
  };

  useMemo(() => {
    if (location?.state?.id) {
      getSingleStatus(setAllStatus, location?.state?.id);
    }
    if (location?.state?.email) {
      getSingleUser(setCurrentProfile, location?.state?.email);
    }
  }, [location?.state?.id, location?.state?.email]);

  return (
    <>
      <FileUploadModal
        getImage={getImage}
        uploadImage={uploadImage}
        modalOpen={modalOpen}
        setModalOpen={setModalOpen}
        currentImage={currentImage}
        progress={progress}
      />

      {showEdit ? (
        <ProfileEdit onEdit={handleEdit} currentUser={currentUser} />
      ) : (
        <div className={`w-auto mx-8 my-8 rounded-md p-5 relative shadow-lg transition-colors duration-200
          ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-900 border border-gray-200'}`}>

          {currentUser.id === location?.state?.id ? (
            <div className="absolute right-5 p-1">
              <HiOutlinePencil
                className={`cursor-pointer hover:bg-gray-200 dark:hover:bg-gray-700 rounded-full p-1 transition-colors duration-200
                  ${isDarkMode ? 'text-white' : 'text-gray-700'}`}
                onClick={handleEdit}
                size={25}
              />
            </div>
          ) : null}

          <div className='flex justify-between gap-5 mb-3 flex-col md:flex-row'>
            <div>
              <div className='flex gap-10 items-center justify-center text-lg font-medium'>
                <img
                  className="w-36 h-36 object-contain rounded-full border-2 border-gray-300 dark:border-gray-600 p-0.5 cursor-pointer transition-all duration-200 hover:shadow-md"
                  onClick={() => setModalOpen(true)}
                  src={
                    Object.values(currentProfile).length === 0
                      ? (currentUser.imageLink || defaultUser)
                      : (currentProfile?.imageLink || defaultUser)
                  }
                  alt="profile"
                />
                <div className={`text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <div className="flex justify-center">{followersCount}</div>
                  <p className="m-0">Followers</p>
                </div>
                <div className={`text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                  <div className="flex justify-center">{followingCount}</div>
                  <p className="m-0">Followings</p>
                </div>
              </div>
              <h3 className={`font-semibold text-2xl font-sans transition-colors duration-200
                ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>
                {Object.values(currentProfile).length === 0 ? currentUser.name : currentProfile?.name}
                {
                  currentUser.id !== location?.state?.id ? (
                    isConnected ? (
                      <span className='ml-5 text-base font-normal text-blue-500 cursor-pointer hover:underline'
                        onClick={() => unfollow(location?.state?.id)}>
                        following
                      </span>
                    ) : (
                      <span className='ml-5 text-base font-normal text-blue-500 cursor-pointer hover:underline'
                        onClick={() => follow(location?.state?.id)}>
                        follow
                      </span>
                    )
                  ) : null
                }
              </h3>
              <p className={`mt-0 font-sans text-base w-80 leading-5 transition-colors duration-200
                ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {Object.values(currentProfile).length === 0 ? currentUser.headline : currentProfile?.headline}
              </p>
              <p className={`text-base font-sans transition-colors duration-200
                ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
                {Object.values(currentProfile).length === 0
                  ? `${currentUser.city}, ${currentUser.country} `
                  : `${currentProfile?.city}, ${currentProfile?.country}`}
              </p>

              <a className='text-blue-500 hover:text-blue-600 dark:hover:text-blue-400 underline transition-colors duration-200'
                target="_blank"
                rel="noopener noreferrer"
                href={Object.values(currentProfile).length === 0 ? currentUser.website : currentProfile?.website}>
                {Object.values(currentProfile).length === 0 ? currentUser.website : currentProfile?.website}
              </a>
            </div>
            <div className='mt-8 mr-8'>
              <p className={`font-sans text-sm font-semibold leading-6 transition-colors duration-200
                ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {Object.values(currentProfile).length === 0 ? currentUser.college : currentProfile?.college}
              </p>
              <p className={`font-sans text-sm font-semibold leading-6 -mt-3 transition-colors duration-200
                ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
                {Object.values(currentProfile).length === 0 ? currentUser.company : currentProfile?.company}
              </p>
            </div>
          </div>
          <p className={`transition-colors duration-200 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            {Object.values(currentProfile).length === 0 ? currentUser.aboutMe : currentProfile?.aboutMe}
          </p>
          <p className={`transition-colors duration-200 ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
            <span className={`font-semibold ${isDarkMode ? 'text-gray-200' : 'text-gray-800'}`}>Skills</span> :&nbsp;
            {Object.values(currentProfile).length === 0 ? currentUser.skills : currentProfile?.skills}
          </p>
        </div>
      )}

      <div className='flex items-center justify-center flex-col pb-4'>
        <div className={`w-4/5 rounded-md p-5 shadow-lg text-center transition-colors duration-200
          ${isDarkMode ? 'bg-gray-800 text-white border border-gray-700' : 'bg-white text-gray-900 border border-gray-200'}`}>
          {allStatuses.length === 0 ?
            <p className={`font-sans text-base m-0 transition-colors duration-200
              ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
              No posts
            </p> :
            allStatuses?.map((posts) => {
              return (
                <div key={posts.id}>
                  <PostsCard posts={posts} />
                </div>
              );
            })
          }
        </div>
      </div>
    </>
  )
}