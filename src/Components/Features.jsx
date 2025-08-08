import React from 'react';

const Features = () => {
    return (
        <div className='max-w-11/12 mx-auto lg:max-w-8/12 my-10'>
            <div className="max-w-xl mx-auto bg-white shadow-lg rounded-2xl p-6 mt-10 border border-green-200">
                <h1 className="text-3xl font-extrabold text-center text-green-700 mb-6 flex items-center justify-center gap-2">
                    🌿 <span>Core Features</span>
                </h1>
                <ul className="space-y-4 text-lg text-gray-700 font-semibold">
                    <li className="bg-green-50 px-4 py-3 rounded-lg shadow-sm hover:bg-green-100 transition">
                        🌱 Plant Profiles
                    </li>
                    <li className="bg-green-50 px-4 py-3 rounded-lg shadow-sm hover:bg-green-100 transition">
                        ⏰ Care Reminders
                    </li>
                    <li className="bg-green-50 px-4 py-3 rounded-lg shadow-sm hover:bg-green-100 transition">
                        📸 Growth Journal
                    </li>
                    <li className="bg-green-50 px-4 py-3 rounded-lg shadow-sm hover:bg-green-100 transition">
                        ☀️ Weather Integration
                    </li>
                    <li className="bg-green-50 px-4 py-3 rounded-lg shadow-sm hover:bg-green-100 transition">
                        🗂️ Personal Plant Management System
                    </li>
                </ul>
            </div>

        </div>
    );
};

export default Features;