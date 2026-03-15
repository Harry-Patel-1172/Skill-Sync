import React, { useEffect, useState } from "react";
import ConnectedUsers from "./common/ConnectedUsers/ConnectedUsers";
import { getAllFollowers, getAllFollowing } from "../api/FirestoreAPI";
import { useTheme } from "../helper/ThemeContext";


export function ConnectionsComponent({ currentUser }) {
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [activeTab, setActiveTab] = useState("followers");
  const { isDarkMode } = useTheme();

  useEffect(() => {
    getAllFollowers(currentUser, setFollowers);
    getAllFollowing(currentUser, setFollowing);
  }, [currentUser]);

  const displayedUsers = activeTab === "followers" ? followers : following;

  return (
    <div className={`min-h-screen p-4 ${isDarkMode ? "bg-gray-900 text-white" : "bg-gray-100 text-gray-900"}`}>
      <div className="flex justify-center sticky top-16 z-10">
        <button
          className={`w-1/2 p-3 text-lg transition-all duration-300 ${activeTab === "followers"
            ? "bg-blue-600 text-white"
            : isDarkMode
              ? "bg-gray-700 hover:bg-gray-600"
              : "bg-gray-300 hover:bg-gray-400"
            }`}
          onClick={() => setActiveTab("followers")}
        >
          Followers
        </button>
        <button
          className={`w-1/2 p-3 text-lg transition-all duration-300 ${activeTab === "following"
            ? "bg-blue-600 text-white"
            : isDarkMode
              ? "bg-gray-700 hover:bg-gray-600"
              : "bg-gray-300 hover:bg-gray-400"
            }`}
          onClick={() => setActiveTab("following")}
        >
          Following
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-4">
        {displayedUsers.map((user) =>
          user.id === currentUser.id ? null : <ConnectedUsers key={user.id} user={user} />
        )}
      </div>
    </div>
  );
}
