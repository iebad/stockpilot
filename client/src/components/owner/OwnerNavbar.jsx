import { useEffect, useState } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";
import ThemeToggle from "../ThemeToggle";
import useThemeToggle from "../../hooks/useThemeToggle";
import { Bell } from "lucide-react";
import { createPortal } from "react-dom";


const pageTitles = {
    "/owner/dashboard": "Dashboard",
    "/owner/products": "Products",
    "/owner/sales": "Sales",
    "/owner/analytics": "Analytics",
    "/owner/settings": "Settings",
    "/owner/staff": "Staff",
    "/owner/profile": "Profile",
};
const OwnerNavbar = ({ notifications = [] }) => {
    const location = useLocation();
    const [profilePicture, setProfilePicture] = useState("");
    const [profile, setProfile] = useState("");
    const [userName, setUserName] = useState("");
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



    return (
        <header className="h-25 sm:px-8 flex items-center justify-end sm:justify-between">

            {/* Page title */}
            <div className="hidden sm:block max-md:ml-17">
                <h2 className="text-2xl font-bold dark:text-[#f1f1f1] text-[#050505]">
                    {currentTitle}
                </h2>

                <p className="text-sm dark:text-[#f1f1f1] text-[#050505]">
                    {new Date().toDateString()}
                </p>
            </div>

            {/* Right side */}
            <div className="flex items-center sm:gap-5">

                
                {profile && (
                                <ThemeToggle/>
                )}

                {/* Notifications */}
<div className="relative">

    <button
        onClick={() => setNotificationOpen(!notificationOpen)}
        className="relative w-11 h-11 rounded-full z-50 dark:hover:bg-zinc-950 hover:shadow-sm cursor-pointer hover:bg-gray-50 flex items-center justify-center dark:text-[#f1f1f1] text-[#050505]"
    >
        <Bell size={18} />

        {notifications.filter(n => !n.isRead).length > 0 && (
            <span className="absolute top-3 right-3.5 bg-red-600 h-1.5 w-1.5 rounded-full"/>
        )}
    </button>

    {/* Notification Dropdown */}
    {notificationOpen && createPortal (
        <>
        <div className="fixed inset-0 z-50"
        onClick={() => {setNotificationOpen(false)}}
        onWheel={() => {setNotificationOpen(false)}}
        onTouchMove={() => {setNotificationOpen(false)}}
        >

        </div>
        <div className="absolute -right-20 sm:right-40 top-20 mt-3 w-80 dark:bg-zinc-950 bg-white rounded-2xl shadow-xl z-50 overflow-hidden">

            <div className="px-4 py-3 border-b dark:border-[#242424] border-gray-100 flex justify-between">
                <h3 className="font-semibold dark:text-[#f1f1f1] text-[#050505]">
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
                            className="px-4 py-3 border-b dark:border-[#242424] border-gray-100 dark:hover:bg-[#050505] hover:bg-gray-50"
                        >
                            <p className="text-sm font-medium dark:text-[#f1f1f1] text-[#050505]"
                            style={{color : notification.type == "Out of Stock" ? "#d81717" : "#d87e18"}}
                            >
                                {notification.type}
                            </p>

                            <p className="text-sm text-gray-500 mt-1">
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
        </>,
        document.body

    )}

</div>

{/* Profile Dropdown */}

    <NavLink
        to="/owner/profile"
    >
<div className="relative dark:hover:bg-zinc-950 hover:shadow-sm hover:bg-gray-50 p-1 max-sm:mr-8 sm:pr-4 rounded-full flex items-center gap-3 cursor-pointer">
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
                  className="w-12 h-12 rounded-full bg-slate-200 text-[#019c59] shrink-0"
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
                    <p className="text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                            {userName}
                    </p>
                ) : (
                    <p className="text-sm font-medium dark:text-[#f1f1f1] text-[#050505]">
                            StockPilot User
                    </p>
                )}

            <p className="text-xs text-gray-500 first-letter:capitalize">
                {userRole} Account
            </p>
        </div>

</div>
    </NavLink>




            </div>

        </header>
    );
};

export default OwnerNavbar;