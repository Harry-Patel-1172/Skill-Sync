import React, { useState } from 'react';

const SettingsPanel = () => {
    const [settings, setSettings] = useState({
        siteTitle: 'My Awesome App',
        siteDescription: 'A simple blog application built with React and Firebase',
        requireCommentApproval: true,
        allowUserRegistration: true
    });

    const handleInputChange = (e) => {
        const { name, value, type, checked } = e.target;
        setSettings({
            ...settings,
            [name]: type === 'checkbox' ? checked : value
        });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Here you would save settings to Firebase
        console.log('Saving settings:', settings);
        // Implementation for saving would be added later
        alert('Settings saved successfully!');
    };

    return (
        <div>
            <h2 className="text-xl font-semibold mb-4">Settings</h2>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="bg-gray-50 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Application Settings</h3>
                    <div className="space-y-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Site Title</label>
                            <input
                                type="text"
                                name="siteTitle"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                value={settings.siteTitle}
                                onChange={handleInputChange}
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700">Site Description</label>
                            <textarea
                                name="siteDescription"
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                rows={3}
                                value={settings.siteDescription}
                                onChange={handleInputChange}
                            />
                        </div>
                    </div>
                </div>

                <div className="bg-gray-50 p-4 rounded">
                    <h3 className="text-lg font-medium mb-2">Moderation Settings</h3>
                    <div className="space-y-4">
                        <div className="flex items-center">
                            <input
                                id="requireCommentApproval"
                                name="requireCommentApproval"
                                type="checkbox"
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                checked={settings.requireCommentApproval}
                                onChange={handleInputChange}
                            />
                            <label htmlFor="requireCommentApproval" className="ml-2 block text-sm text-gray-700">
                                Require approval for new comments
                            </label>
                        </div>
                        <div className="flex items-center">
                            <input
                                id="allowUserRegistration"
                                name="allowUserRegistration"
                                type="checkbox"
                                className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
                                checked={settings.allowUserRegistration}
                                onChange={handleInputChange}
                            />
                            <label htmlFor="allowUserRegistration" className="ml-2 block text-sm text-gray-700">
                                Allow new user registration
                            </label>
                        </div>
                    </div>
                </div>

                <div className="text-right">
                    <button
                        type="submit"
                        className="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
                    >
                        Save Settings
                    </button>
                </div>
            </form>
        </div>
    );
};

export default SettingsPanel;