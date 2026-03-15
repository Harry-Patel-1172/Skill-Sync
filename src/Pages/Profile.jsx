import React, { useEffect, useState } from "react";
import ProfileComponent from '../Components/ProfileComponent';
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "../firebaseConfig";
import { useNavigate } from "react-router-dom";
import Loader from "../Components/common/Loader/Loader";
import { useTheme } from "../helper/ThemeContext";

export default function Profile({ currentUser }) {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();
    const { isDarkMode } = useTheme();

    useEffect(() => {
        onAuthStateChanged(auth, res => {
            if (!res?.accessToken) {
                navigate('/');
            } else {
                setLoading(false);
            }
        });
    }, [navigate]);

    return (
        <div className={`container mx-auto py-4 transition-colors duration-200
            ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
            {loading ?
                <div className="flex justify-center items-center h-screen">
                    <Loader />
                </div>
                :
                <ProfileComponent currentUser={currentUser} />
            }
        </div>
    );
}