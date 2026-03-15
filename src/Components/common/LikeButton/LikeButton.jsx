import React, { useMemo, useState, useRef, useEffect } from "react";
import { AiOutlineHeart, AiFillHeart, AiOutlineComment } from "react-icons/ai";
import { getCurrentTimeStamp } from "../../../helper/useMoment";
import { likePost, getLikesByUser, postComment, getComments } from "../../../api/FirestoreAPI";
import { useTheme } from "../../../helper/ThemeContext";
import { IoSend } from "react-icons/io5";
import user from "../../../assets/user.jpg";

export default function LikeButton({ userID, postID, currentUser, allUsers }) {
    const [likesCount, setLikesCount] = useState(0);
    const [showCommentBox, setShowCommentBox] = useState(false);
    const [liked, setLiked] = useState(false);
    const [comment, setComment] = useState("");
    const [comments, setComments] = useState([]);

    const { isDarkMode } = useTheme();
    const commentRef = useRef(null);

    const showComments = () => {
        setShowCommentBox(true);
    }
    const handleLike = () => {
        likePost(userID, postID, liked);
    };

    const getComment = (event) => {
        setComment(event.target.value);
    };

    const addComment = () => {
        postComment(postID, comment, getCurrentTimeStamp("LLL"), currentUser?.name, currentUser?.id);
        setComment("");
    };

    useMemo(() => {
        getLikesByUser(userID, postID, setLiked, setLikesCount);
        getComments(postID, setComments);
    }, [userID, postID]);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (commentRef.current && !commentRef.current.contains(event.target)) {
                setShowCommentBox(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);

        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, [showCommentBox]);

    return (
        <div
            className={`flex flex-col gap-2 p-3 transition-all duration-300 
                ${isDarkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"}`}
        >
            <hr className={`${isDarkMode ? "border-gray-700" : "border-gray-300"}`} />

            <div className="grid grid-cols-2 gap-4 mt-2">
                <button
                    onClick={handleLike}
                    className={`flex items-center gap-2 hover:text-blue-500 transition-all duration-300 
                        ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                    {liked ? <AiFillHeart size={25} className="text-red-500" /> : <AiOutlineHeart size={25} />}
                    <p>{likesCount} Likes</p>
                </button>

                <button
                    ref={commentRef}
                    onClick={showComments}
                    className={`flex items-center gap-2 hover:text-blue-500 transition-all duration-300 
                        ${isDarkMode ? "text-gray-300" : "text-gray-600"}`}
                >
                    <AiOutlineComment size={25} />
                    <p>Comments</p>
                </button>
            </div>
            {showCommentBox && (
                <div ref={commentRef} className="mt-3">
                    <div className="comment-sender relative">
                        <input
                            onChange={getComment}
                            placeholder="Add a comment..."
                            className={`w-full p-2 rounded-lg border focus:outline-none focus:ring-2 focus:ring-blue-500 
                                transition-all duration-300
                                ${isDarkMode ? "bg-gray-800 text-gray-200 border-gray-700" : "bg-gray-100 text-gray-900 border-gray-300"}`}
                            name="comment"
                            value={comment}
                        />
                        <button
                            className="absolute right-3 top-1/2 transform -translate-y-1/2"
                            onClick={addComment}
                        >
                            <IoSend size={25} className={`${isDarkMode ? "text-gray-200" : "text-gray-700"}`} />
                        </button>
                    </div>

                    <div className="mt-3 max-h-40 overflow-y-auto space-y-3 scrollbar-hidden">
                        {comments.length > 0 ? (
                            comments.map((comment) => (
                                <div key={comment.id} className={`p-2 rounded-lg transition-all duration-300 
                                    ${isDarkMode ? "bg-gray-800 text-gray-200" : "bg-gray-100 text-gray-900"}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <img
                                            alt="profile"
                                            className="w-8 h-8 rounded-full object-cover"
                                            src={allUsers.find((user) => user.id === comment.userID)?.imageLink || user}
                                        />
                                        <p className="font-semibold">{comment.name}</p>
                                    </div>
                                    <p className="mt-1">{comment.comment}</p>
                                    <p className="text-sm opacity-70">{comment.timeStamp}</p>
                                </div>
                            ))
                        ) : (
                            <p className="text-gray-500">No comments yet.</p>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
