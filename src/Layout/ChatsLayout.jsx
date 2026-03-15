import React, { useState, useEffect } from "react";
import Topbar from "../Components/common/topbar/Topbar";
import { getCurrentUser, getAllConnectedUsers } from "../api/FirestoreAPI";
import ChatWindow from "../Components/common/ChatWindow/ChatWindow";
import ChatUser from "../Components/common/ChatUser/ChatUser";
import chatBg from "../assets/chat-bg.jpg";
import darkChatBg from "../assets/dark-chat-bg.jpg";
import { useTheme } from "../helper/ThemeContext";

export default function ChatsLayout() {
  const { isDarkMode } = useTheme();
  const [currentUser, setCurrentUser] = useState({});
  const [connectedUsers, setConnectedUsers] = useState([]);
  const [selectedChat, setSelectedChat] = useState(null);

  useEffect(() => {
    getCurrentUser(setCurrentUser);
  }, []);

  useEffect(() => {
    if (currentUser.id) {
      getAllConnectedUsers(currentUser, setConnectedUsers);
    }
  }, [currentUser]);

  const selectChat = (user) => {
    setSelectedChat(user);
  };

  return (
    <div className={`min-h-screen flex flex-col ${isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"}`}>
      <Topbar currentUser={currentUser} />
      <div className="flex overflow-hidden h-[calc(100vh-70px)]">
        {/* Left Sidebar - Chat List */}
        <div className={`w-1/4 h-full border-r ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"}`}>
          <div className="text-xl font-semibold flex items-center justify-center h-14 border-b">
            Chats
          </div>
          <div className="h-[calc(100vh-130px)] overflow-y-auto p-2">
            {connectedUsers.map((user) => (
              <ChatUser key={user.id} user={user} selectChat={selectChat} />
            ))}
          </div>
        </div>

        {/* Right Section - Chat Window */}
        <div
          className={`w-3/4 h-full flex items-center justify-center ${isDarkMode ? "bg-gray-900" : "bg-white"}`}
          style={{
            backgroundImage: `url(${isDarkMode ? darkChatBg : chatBg})`,
            backgroundSize: "300px 300px",
            backgroundRepeat: "repeat",
            backgroundPosition: "top left",
          }}
        >
          {selectedChat && (
            <ChatWindow currentUser={currentUser} selectedChat={selectedChat} />
          )}
        </div>
      </div>
    </div>
  );
}
