import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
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

    const currentTitle = pageTitles[location.pathname] || "Dashboard";

    useEffect(() => {
        const loadProfilePicture = async () => {
            try {
                const response = await api.get("/api/auth/me");
                setProfilePicture(response.data.user.profilePicture || "");
            } catch (error) {
                console.error("Failed to load profile picture:", error);
            }
        };

        loadProfilePicture();
    }, []);

    return (
        <header className="h-20 bg-white border-b border-gray-200 px-8 flex items-center justify-between">

            {/* Page title */}
            <div>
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

                {/* Profile */}
                <div className="flex items-center gap-3 cursor-pointer">

                    <div className="w-10 h-10 rounded-full bg-[#D9F5E9] text-[#145C48] flex items-center justify-center font-semibold">
                        {profilePicture &&
                            <img
                                className="w-full h-full rounded-full object-cover"
                                src={`${api.defaults.baseURL}${profilePicture}`}
                                alt="Profile"
                            />
                        }
                    </div>

                    <div className="hidden sm:block">
                        <p className="text-sm font-medium text-gray-800">
                            Ebad
                        </p>

                        <p className="text-xs text-gray-500">
                            Business Owner
                        </p>
                    </div>

                    <span className="text-gray-400">⌄</span>

                </div>

            </div>

        </header>
    );
};

export default OwnerNavbar;