import React, { useState } from "react";
import { IoSend } from "react-icons/io5";
import { useTheme } from "../../../helper/ThemeContext";
import defaultUser from "../../../assets/user.jpg";
import chatBg from "../../../assets/chat-bg.jpg";
import darkChatBg from "../../../assets/dark-chat-bg.jpg";
import { sendMessage, useChatMessages } from "../../../api/ChatAPI";

export default function ChatWindow({ currentUser, selectedChat }) {
    const { isDarkMode } = useTheme();

    const generateChatId = (userId1, userId2) => {
        return userId1 < userId2 ? `${userId1}_${userId2}` : `${userId2}_${userId1}`;
    };

    const chatId = generateChatId(currentUser.id, selectedChat.id);
    const messages = useChatMessages(chatId);
    const [newMessage, setNewMessage] = useState("");

    const handleSend = () => {
        if (newMessage.trim()) {
            sendMessage(chatId, currentUser.id, newMessage);
            setNewMessage("");
        }
    };

    const formatTimestamp = (timestamp) => {
        if (!timestamp) return "";
        const date = timestamp.toDate();
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    return (
        <div
            className={`w-full relative h-full bg-transparent flex flex-col ${isDarkMode ? "bg-gray-900 text-white" : "bg-white text-gray-900"
                }`}
        >
            {/* User Info Header */}
            <div
                className={`flex items-center gap-4 py-2 px-4 border-b ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
                    }`}
            >
                <img
                    src={selectedChat.imageLink ? selectedChat.imageLink : defaultUser}
                    alt="User"
                    className="w-12 h-12 rounded-full object-cover"
                />
                <div className="text-lg font-medium">{selectedChat.name}</div>
            </div>

            {/* Messages List */}
            <div className="flex flex-col gap-3 flex-1 overflow-y-auto p-4 scrollbar-hidden">
                {messages.map((msg, index) => (
                    <div
                        key={index}
                        className={`flex flex-col max-w-[60%] p-3 rounded-lg text-sm ${msg.senderId === currentUser.id
                            ? "bg-blue-500 text-white self-end"
                            : "bg-gray-300 text-black self-start"
                            }`}
                    >
                        <p>{msg.text}</p>
                        <span className="text-xs text-gray-200 mt-1 text-right">
                            {formatTimestamp(msg.timestamp)}
                        </span>
                    </div>
                ))}
            </div>

            {/* Message Input */}
            <div
                className={`flex items-center p-2 border-t ${isDarkMode ? "bg-gray-800 border-gray-700" : "bg-white border-gray-300"
                    }`}
            >
                <input
                    type="text"
                    className={`flex-1 p-3 rounded-l-full outline-none ${isDarkMode ? "bg-gray-700 text-white" : "bg-gray-100 text-black"
                        }`}
                    placeholder="Type a message..."
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && handleSend()}
                />
                <button
                    className="bg-blue-500 text-white p-3 rounded-r-full"
                    onClick={handleSend}
                >
                    <IoSend size={25} />
                </button>
            </div>
        </div>
    );
}
