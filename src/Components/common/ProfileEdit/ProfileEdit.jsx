import React, { useState } from 'react';
import { editProfile } from '../../../api/FirestoreAPI';
import { AiOutlineClose } from 'react-icons/ai';
import { Button } from 'antd';
import { useTheme } from "../../../helper/ThemeContext";

export default function ProfileEdit({ onEdit, currentUser }) {
    const [editInputs, setEditInputs] = useState(currentUser);
    const { isDarkMode } = useTheme();

    const getInput = (event) => {
        let { name, value } = event.target;
        let input = { [name]: value };
        setEditInputs({ ...editInputs, ...input });
    };

    const updateProfileData = async () => {
        await editProfile(currentUser?.id, editInputs);
        await onEdit();
    };

    return (
        <div className="fixed w-full h-full inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="relative w-full max-w-2xl mx-4 my-6 h-[90vh]">
                <div className={`rounded-lg shadow-lg flex flex-col h-full transition-colors duration-200 ${isDarkMode ? 'bg-gray-800 text-white' : 'bg-white text-gray-900'}`}>
                    <div className="flex justify-between items-center border-b p-4 ${isDarkMode ? 'border-gray-700' : 'border-gray-200'}">
                        <h2 className="text-xl font-semibold">Edit Profile</h2>
                        <AiOutlineClose
                            onClick={onEdit}
                            className={`cursor-pointer hover:text-blue-500 transition-colors duration-200 ${isDarkMode ? 'text-white' : 'text-gray-900'}`}
                            size={25}
                        />
                    </div>

                    <div className="flex-1 overflow-y-auto p-6 space-y-4">
                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Name</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Name"
                                name="name"
                                value={editInputs.name}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Headline</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Headline"
                                name="headline"
                                value={editInputs.headline}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Country</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Country"
                                name="country"
                                value={editInputs.country}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>City</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="City"
                                name="city"
                                value={editInputs.city}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Company</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Company"
                                name="company"
                                value={editInputs.company}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Industry</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Industry"
                                name="industry"
                                value={editInputs.industry}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>College</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="College"
                                name="college"
                                value={editInputs.college}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Website</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Website"
                                name="website"
                                value={editInputs.website}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>About Me</label>
                            <textarea
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                rows={5}
                                placeholder="About Me"
                                name="aboutMe"
                                value={editInputs.aboutMe}
                            />
                        </div>

                        <div className="flex flex-col">
                            <label className={`mb-1 font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>Skills</label>
                            <input
                                onChange={getInput}
                                className={`px-4 py-2 rounded-md border outline-none focus:ring-2 focus:ring-blue-500 transition-all duration-200 ${isDarkMode
                                        ? 'bg-gray-700 border-gray-600 text-white placeholder-gray-400'
                                        : 'bg-gray-50 border-gray-300 text-gray-900 placeholder-gray-500'
                                    }`}
                                type="text"
                                placeholder="Skills"
                                name="skills"
                                value={editInputs.skills}
                            />
                        </div>
                    </div>

                    <div className={`p-4 border-t flex justify-end ${isDarkMode ? 'bg-gray-800 border-gray-700' : 'bg-gray-50 border-gray-200'}`}>
                        <Button
                            className={`mr-2 px-4 py-1 rounded-md font-medium transition-colors duration-200 ${isDarkMode
                                    ? 'bg-gray-700 text-gray-300 hover:bg-gray-600'
                                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                }`}
                            onClick={onEdit}
                        >
                            Cancel
                        </Button>
                        <Button
                            className="px-4 py-1 rounded-md font-medium bg-blue-500 hover:bg-blue-600 text-white transition-colors duration-200"
                            onClick={updateProfileData}
                        >
                            Save Changes
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}