// RegisterComponent.jsx
import React, { useState } from "react";
import { RegisterAPI } from "../api/AuthAPI";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { postUserData } from "../api/FirestoreAPI";
import { getUniqueID } from "../helper/getUniqueId";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import { useTheme } from "../helper/ThemeContext";

export default function RegisterComponent() {
  const navigate = useNavigate();
  const [credentials, setCredentials] = useState({ name: "", email: "", password: "" });
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const { isDarkMode } = useTheme();

  const register = async (e) => {
    e.preventDefault();
    if (!credentials.name || !credentials.email || !credentials.password) {
      toast.error("Please fill in all fields");
      return;
    }

    if (credentials.password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return;
    }

    setIsLoading(true);
    try {
      const res = await RegisterAPI(credentials.email, credentials.password);
      await postUserData({
        name: credentials.name,
        email: credentials.email,
        userID: getUniqueID(),
        createdAt: new Date().toISOString(),
      });
      localStorage.setItem("userEmail", res.user.email);
      toast.success("Account Created Successfully");
      navigate("/home");
    } catch (err) {
      toast.error("Cannot create your account. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={`min-h-screen flex items-center justify-center p-4 transition-colors duration-200 ${isDarkMode ? 'bg-gray-900' : 'bg-gray-50'}`}>
      <div className={`w-full max-w-md p-8 rounded-lg shadow-lg ${isDarkMode ? 'bg-gray-800' : 'bg-white'}`}>
        <h1 className={`text-3xl font-bold mb-6 text-center ${isDarkMode ? 'text-white' : 'text-gray-900'}`}>
          Create Your Account
        </h1>

        <form onSubmit={register} className="space-y-4">
          <div>
            <input
              type="text"
              value={credentials.name}
              onChange={(e) => setCredentials({ ...credentials, name: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 ${isDarkMode
                ? 'bg-gray-700 border-gray-600 text-white focus:ring-blue-500'
                : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-400'
                }`}
              placeholder="Your Name"
              required
            />
          </div>

          <div>
            <input
              type="email"
              value={credentials.email}
              onChange={(e) => setCredentials({ ...credentials, email: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 ${isDarkMode
                ? 'bg-gray-700 border-gray-600 text-white focus:ring-blue-500'
                : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-400'
                }`}
              placeholder="Email"
              required
            />
          </div>

          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              value={credentials.password}
              onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
              className={`w-full px-4 py-2 rounded-lg border focus:outline-none focus:ring-2 ${isDarkMode
                ? 'bg-gray-700 border-gray-600 text-white focus:ring-blue-500'
                : 'bg-white border-gray-300 text-gray-900 focus:ring-blue-400'
                }`}
              placeholder="Password (6 or more characters)"
              required
              minLength={6}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className={`absolute right-3 top-1/2 -translate-y-1/2 ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-2 px-4 rounded-lg font-medium transition-colors duration-200 ${isLoading
              ? 'bg-gray-400 cursor-not-allowed'
              : isDarkMode
                ? 'bg-blue-600 hover:bg-blue-700 text-white'
                : 'bg-blue-500 hover:bg-blue-600 text-white'
              }`}
          >
            {isLoading ? 'Creating Account...' : 'Join Now'}
          </button>
        </form>

        <p className={`mt-6 text-center ${isDarkMode ? 'text-gray-300' : 'text-gray-600'}`}>
          Already have an account?{' '}
          <button
            onClick={() => navigate("/")}
            className={`font-medium ${isDarkMode ? 'text-blue-400 hover:text-blue-300' : 'text-blue-600 hover:text-blue-700'}`}
          >
            Sign in
          </button>
        </p>
      </div>
    </div>
  );
}