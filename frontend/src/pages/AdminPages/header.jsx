import React, { useRef, useEffect } from "react";
import { Link } from "react-router-dom";
import { Sun, Moon } from "lucide-react";

const HeaderCompo = ({ admin, darkMode, setDarkMode, dropdownOpen, setDropdownOpen, title }) => {
    const dropdownRef = useRef();

    const toggleDarkMode = () => {
        setDarkMode((prev) => !prev);
        document.documentElement.classList.toggle("dark");
    };

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
                setDropdownOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setDropdownOpen]);

    return (
        <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-neutral-900 shadow-md">
            <h1 className="font-bold text-primary capitalize">{title}</h1>
            <div className="flex items-center gap-4">
                <div className="relative" ref={dropdownRef}>
                    <button
                        onClick={() => setDropdownOpen((prev) => !prev)}
                        className="flex items-center   py-1 gap-2 bg-white dark:bg-neutral-800  hover:bg-primary/10 dark:hover:bg-white/10 transition"
                    >
                        <div className="text-left mx-2">
                            <div className="text-sm font-bold text-primary dark:text-white">
                                {admin.username?.split(" ")[0]}
                            </div>
                            <div className="text-xs text-gray-500 dark:text-gray-300">Admin</div>
                        </div>
                        <img
                            src={`http://localhost:5000/uploads/${admin.profilePicture || "default.png"}`}
                            alt="Admin"
                            className="w-9 h-9 rounded-full object-cover border"
                            onError={(e) => {
                                e.target.onerror = null;
                                e.target.src = "http://localhost:5000/uploads/default.png";
                            }}
                        />
                    </button>

                    {dropdownOpen && (
                        <div className="absolute right-0 mt-2 w-40 bg-white dark:bg-neutral-800 rounded-lg shadow-lg border border-gray-200 dark:border-neutral-700 z-50">
                            <Link
                                to="/admin/profile"
                                className="block px-4 py-2 text-sm text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-700"
                                onClick={() => setDropdownOpen(false)}
                            >
                                Profile
                            </Link>
                            <Link
                                to="/admin/settings"
                                className="block px-4 py-2 text-sm text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-700"
                                onClick={() => setDropdownOpen(false)}
                            >
                                Settings
                            </Link>

                            <button
                                onClick={() => {
                                    toggleDarkMode();
                                    setDropdownOpen(false);
                                }}
                                className="flex items-center gap-2 w-full px-4 py-2 text-sm text-gray-800 dark:text-white hover:bg-gray-100 dark:hover:bg-neutral-700"
                            >
                                {darkMode ? (
                                    <>
                                        <Sun className="w-4 h-4 text-yellow-400" />
                                        Light Mode
                                    </>
                                ) : (
                                    <>
                                        <Moon className="w-4 h-4 text-gray-800 dark:text-white" />
                                        Dark Mode
                                    </>
                                )}
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </header>
    );
};

export default HeaderCompo;
