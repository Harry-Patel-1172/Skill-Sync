import React from "react";
import { useTheme } from "../../../helper/ThemeContext";
import defaultUser from "../../../assets/user.jpg";

export default function ChatUser({ user, selectChat }) {
    const { isDarkMode } = useTheme();

    const formatTimestamp = (timestamp) => {
        if (!timestamp) return "";
        const date = timestamp.toDate();
        return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    };

    return (
        <div
            className={`flex items-center gap-3 p-3 cursor-pointer rounded-lg transition-all duration-300 ${isDarkMode ? "bg-gray-800 text-white" : "bg-white text-gray-900"
                } hover:bg-opacity-75`}
            onClick={() => selectChat(user)}
        >
            <img
                src={user.imageLink ? user.imageLink : defaultUser}
                alt="User"
                className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-grow min-w-0">
                <div className="font-medium">{user.name}</div>
                <div className="flex justify-between items-center w-full text-sm text-gray-500">
                    <div className="truncate max-w-[70%]">{user.lastMessage}</div>
                    <div className="text-xs">{formatTimestamp(user.timestamp)}</div>
                </div>
            </div>
        </div>
    );
}
