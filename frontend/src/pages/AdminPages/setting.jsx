import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogOut, Home, Lock } from "lucide-react";
import axios from "axios";
import HeaderCompo from "./header";

const SettingsPage = () => {
    const navigate = useNavigate();
    const [admin, setAdmin] = useState({});
    const [darkMode, setDarkMode] = useState(false);
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const dropdownRef = useRef();

    // Fetch admin profile
    useEffect(() => {
        const token = localStorage.getItem("token");
        if (!token) return;

        axios
            .get("http://localhost:5000/api/profile", {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setAdmin(res.data))
            .catch((err) => console.error("Error loading profile", err));
    }, []);

    // Close dropdown on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    // Toggle dark mode
    const toggleDarkMode = () => {
        setDarkMode(!darkMode);
        document.documentElement.classList.toggle("dark");
    };

    // Navigation actions
    const handleLogout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    const handleChangePassword = () => {
        navigate("/request-reset");
    };

    const handleGoHome = () => {
        navigate("/");
    };

    return (
        <main className="min-h-screen bg-gray-100 dark:bg-neutral-900 text-black dark:text-white md:ml-64">
            {/* Header */}
            <HeaderCompo
                admin={admin}
                darkMode={darkMode}
                setDarkMode={setDarkMode}
                dropdownOpen={dropdownOpen}
                setDropdownOpen={setDropdownOpen}
                dropdownRef={dropdownRef}
                toggleDarkMode={toggleDarkMode}
                title="Settings"
            />

            {/* Content */}
            <div className="flex flex-col items-center justify-center px-6 py-10">
                <div className="w-full flex flex-row flex-wrap gap-x-6 gap-y-4">
                    <button
                        onClick={handleChangePassword}
                        className="flex items-center justify-start gap-x-3 bg-cyan-500 hover:bg-cyan-600 text-white text-lg py-4 px-6 rounded-lg font-semibold transition" >
                        <Lock className="w-6 h-6" />
                        <span>Change Password</span>
                    </button>
                    <button
                        onClick={handleGoHome}
                        className="flex items-center justify-start gap-x-3 bg-blue-500 hover:bg-blue-600 text-white text-lg py-4 px-6 rounded-lg font-semibold transition"
                    >
                        <Home className="w-6 h-6" />
                        <span>Go to Home</span>
                    </button>

                    <button
                        onClick={handleLogout}
                        className="flex items-center justify-start gap-x-3 bg-red-500 hover:bg-red-600 text-white text-lg py-4 px-6 rounded-lg font-semibold transition"
                    >
                        <LogOut className="w-6 h-6" />
                        <span>Logout</span>
                    </button>
                </div> </div>
        </main>
    );
};

export default SettingsPage;
