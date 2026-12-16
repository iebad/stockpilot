import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";
import ThemeToggle from "../ThemeToggle";
import useThemeToggle from "../../hooks/useThemeToggle";


const pageTitles = {
    "/owner/dashboard": "Dashboard",
    "/owner/products": "Products",
    "/owner/inventory": "Inventory",
    "/owner/sales": "Sales",
    "/owner/analytics": "Analytics",
    "/owner/settings": "Settings",
};
const OwnerNavbar = ({ notifications = [] }) => {
    const location = useLocation();
    const [profilePicture, setProfilePicture] = useState("");
    const [profile, setProfile] = useState("");
    const [userName, setUserName] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [error, setError] = useState("");
    const [userRole, setUserRole] = useState("");
    const [notificationOpen, setNotificationOpen] = useState(false);
    
    const { theme , handleThemeToggle} = useThemeToggle();

    const navigate = useNavigate();

    const currentTitle = pageTitles[location.pathname] || "Dashboard";

    useEffect(() => {
        const loadProfile = async () => {
            setError("");
            try {
                const response = await api.get("/api/auth/me");
                setProfilePicture(response.data.user.profilePicture);
                setUserName(response.data.user.name || "");
                setUserRole(response.data.user.role || []);
                setProfile(response.data.user)
            } catch (error) {
                setError("Failed to load profile picture");
            }
        };

        loadProfile();
    }, []);

    const logoutUser = async () => {
        setError("");
        try {
            const response = await api.post("/api/logout");
            window.location.reload();
        } catch (error) {
            setError("Something Went Wrong");
        }
    }

    return (
        <header className="h-20 bg-white dark:bg-gray-700 border-b border-gray-200 px-8 flex items-center justify-between">

            {/* Page title */}
            <div className="max-md:ml-10">
                <h2 className="text-xl font-semibold text-gray-800">
                    {currentTitle}
                </h2>

                <p className="text-sm text-gray-500">
                    Welcome back to StockPilot
                </p>
            </div>

            {/* Right side */}
            <div className="flex items-center gap-5">

                
                {profile && (
                                <ThemeToggle/>
                )}

                {/* Notifications */}
<div className="relative">

    <button
        onClick={() => setNotificationOpen(!notificationOpen)}
        className="relative w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-600"
    >
        ♧

        {notifications.filter(n => !n.isRead).length > 0 && (
            <span className="absolute top-1 right-1 bg-red-500 text-white text-xs rounded-full px-1">
                {notifications.filter(n => !n.isRead).length}
            </span>
        )}
    </button>

    {/* Notification Dropdown */}
    {notificationOpen && (
        <div className="absolute right-0 top-full mt-3 w-80 bg-white border border-gray-200 rounded-2xl shadow-xl z-50 overflow-hidden">

            <div className="px-4 py-3 border-b border-gray-100 flex justify-between">
                <h3 className="font-semibold text-gray-800">
                    Notifications
                </h3>
                <span className="text-xs text-gray-500">
                    {notifications.length} total
                </span>
            </div>

            <div className="max-h-80 overflow-y-auto">
                {notifications.length === 0 ? (
                    <p className="text-sm text-gray-500 text-center py-8">
                        No notifications yet
                    </p>
                ) : (
                    notifications.map(notification => (
                        <div
                            key={notification._id}
                            className="px-4 py-3 border-b border-gray-100 hover:bg-gray-50"
                        >
                            <p className="text-sm font-medium text-gray-800">
                                {notification.type}
                            </p>

                            <p className="text-sm text-gray-600 mt-1">
                                {notification.message}
                            </p>

                            <p className="text-xs text-gray-400 mt-2">
                                {new Date(notification.createdAt).toLocaleString()}
                            </p>
                        </div>
                    ))
                )}
            </div>
        </div>
    )}

</div>

{/* Profile Dropdown */}
<div className="relative">

    <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-3 cursor-pointer"
    >
        {userRole === "owner" && (
        <div className="w-10 h-10 rounded-full bg-[#D9F5E9] text-[#145C48] flex items-center justify-center font-semibold overflow-hidden">

            {profilePicture ? (
                <img
                    className="w-full h-full object-cover"
                    src={profilePicture}
                    alt="Profile"
                />
            ) : (
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="w-12 h-12 rounded-full bg-slate-200 text-[#066649] shrink-0"
                >
                  {/* Head */}
                  <circle cx="12" cy="9.5" r="4" />
                  {/* Shoulders */}
                  <path d="M4.5 21.5C4.5 17.634 7.85786 14.5 12 14.5C16.1421 14.5 19.5 17.634 19.5 21.5V24H4.5V21.5Z" />
                </svg>

            )}

        </div>
        )}

        <div className="hidden sm:block text-left">
                {userName ? (
                    <p className="text-sm font-medium text-gray-800">
                            {userName}
                    </p>
                ) : (
                    <p className="text-sm font-medium text-gray-800">
                            StockPilot User
                    </p>
                )}

            <p className="text-xs text-gray-500 first-letter:capitalize">
                {userRole} Account
            </p>
        </div>

        <span className="text-gray-400">⌄</span>

    </button>

    {/* Dropdown */}
    {dropdownOpen && (
<div className="absolute right-0 top-full mt-3 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-50">

    {/* Account Information */}
    <div className="px-4 py-4 bg-gray-50 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-800">
            {userName || "My Account"}
        </p>

        <span className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
            userRole === "owner"
                ? "bg-green-100 text-green-800"
                : "bg-blue-100 text-blue-800"
        }`}>
            {userRole === "owner" ? "Business Owner" : `${userRole} Account`}
        </span>

        {userRole === "staff" && (
            <p className="text-xs text-gray-500 mt-2">
                Your account access is managed by your owner.
            </p>
        )}
    </div>

    {/* Menu Options */}
    <div className="p-2 space-y-1">
 
        {userRole === "owner" && (
            <button
                onClick={() => {
                    navigate("/owner/profile");
                    setDropdownOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
                <span className="text-lg">👤</span>
                My Profile
            </button>
        )}

        {userRole === "owner" && (
            <button
                onClick={() => {
                    navigate("/owner/settings");
                    setDropdownOpen(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
                <span className="text-lg">⚙</span>
                Settings
            </button>
        )}

        <div className="border-t border-gray-100 my-1" />

        <button
            onClick={() => {
                logoutUser();
                setDropdownOpen(false);
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
            <span className="text-lg">↪</span>
            Logout
        </button>

    </div>
</div>
    )}

</div>

            </div>

        </header>
    );
};

export default OwnerNavbar;