import { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";

const pageTitles = {
    "/owner/dashboard": "Dashboard",
    "/owner/products": "Products",
    "/owner/inventory": "Inventory",
    "/owner/sales": "Sales",
    "/owner/analytics": "Analytics",
    "/owner/settings": "Settings",
};
const OwnerNavbar = () => {
    const location = useLocation();
    const [profilePicture, setProfilePicture] = useState("");
    const [userName, setUserName] = useState("");
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();

    const currentTitle = pageTitles[location.pathname] || "Dashboard";

    useEffect(() => {
        const loadProfile = async () => {
            setError("");
            try {
                const response = await api.get("/api/auth/me");
                setProfilePicture(response.data.user.profilePicture || "");
                setUserName(response.data.user.name || "");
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
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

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

                {/* Notifications */}
                <button className="relative w-10 h-10 rounded-xl hover:bg-gray-100 flex items-center justify-center text-gray-600">
                    ♧

                    <span className="absolute top-2 right-2 w-2 h-2 rounded-full bg-emerald-500" />
                </button>

{/* Profile Dropdown */}
<div className="relative">

    <button
        onClick={() => setDropdownOpen(!dropdownOpen)}
        className="flex items-center gap-3 cursor-pointer"
    >

        <div className="w-10 h-10 rounded-full bg-[#D9F5E9] text-[#145C48] flex items-center justify-center font-semibold overflow-hidden">

            {profilePicture ? (
                <img
                    className="w-full h-full object-cover"
                    src={`${api.defaults.baseURL}${profilePicture}`}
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

        <div className="hidden sm:block text-left">
                {userName ? (
                    <p className="text-sm font-medium text-gray-800">
                            {userName}
                    </p>
                ) : (
                    <p className="text-sm font-medium text-gray-800">
                            My Business
                    </p>
                )}

            <p className="text-xs text-gray-500">
                Business Owner
            </p>
        </div>

        <span className="text-gray-400">⌄</span>

    </button>

    {/* Dropdown */}
    {dropdownOpen && (
        <div className="absolute right-0 top-full mt-3 w-48 bg-white border border-gray-200 rounded-xl shadow-lg py-2 z-50">

            <button
                onClick={() => {
                    navigate("/owner/profile");
                    setDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
            >
                My Profile
            </button>

            <button
                onClick={() => {
                    navigate("/owner/settings");
                    setDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50"
            >
                Settings
            </button>

            <div className="border-t border-gray-100 my-1"></div>

            <button
                onClick={
                    () => {
                    logoutUser()
                    setDropdownOpen(false);
                }}
                className="w-full text-left px-4 py-2.5 text-sm text-red-600 hover:bg-red-50"
            >
                Logout
            </button>

        </div>
    )}

</div>

            </div>

        </header>
    );
};

export default OwnerNavbar;