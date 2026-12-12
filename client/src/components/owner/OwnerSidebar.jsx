
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api from "../../services/api";

const navigation = [
    { name: "Home", path: "/", icon: "|^|" },
    { name: "Dashboard", path: "/owner/dashboard", icon: "▦" },
    { name: "Products", path: "/owner/products", icon: "□" },
    { name: "Sales", path: "/owner/sales", icon: "↗" },
    { name: "Analytics", path: "/owner/analytics", icon: "▥" },
    { name: "Staff", path: "/owner/staff", icon: "▥" }
];

const OwnerSidebar = () => {
    const [profilePicture, setProfilePicture] = useState(null);
    const [userName, setUserName] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [userRole, setUserRole] = useState("");
    const [permissions, setPermissions] = useState([]);

    useEffect(() => {
        const getProfile = async () => {
            try {
                const response = await api.get("/api/auth/me");
                setProfilePicture(response.data.user.profilePicture);
                setUserName(response.data.user.name);
                setUserRole(response.data.user.role);
                setPermissions(response.data.user.permissions || []);
            } catch (error) {
                console.error(error.message);
            }
        };

        getProfile();
    }, []);

    const filteredNavigation = navigation.filter((item) => {
    if (userRole === "owner" || userRole === "admin") return true;

    if (item.name === "Products") return permissions.includes("products");
    if (item.name === "Sales") return permissions.includes("sales");
    if (item.name === "Analytics") return permissions.includes("analytics");

    return false;
    });

    return (
        <>
            {/* Mobile menu button */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed top-4 left-4 z-60 bg-[#102D2A] text-white p-3 rounded-xl shadow-lg"
            >
                {isOpen ? "✕" : "☰"}
            </button>

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    className="md:hidden fixed inset-0 bg-black/50 z-40"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed top-0 left-0 z-50
                    w-64 h-screen
                    bg-[#102D2A] text-white
                    flex flex-col
                    transition-transform duration-300 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-full"}
                    md:translate-x-0
                `}
            >
                {/* Logo */}
                <div className="h-20 flex items-center px-7 border-b border-white/10">
                    <h1 className="text-2xl font-bold tracking-tight">
                        Stock<span className="text-[#72E2B8]">Pilot</span>
                    </h1>
                </div>

                {/* Navigation */}
                <div className="px-4 py-7">
                    <p className="text-xs text-gray-400 uppercase tracking-widest px-3 mb-4">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {filteredNavigation.map((item) => (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                                        isActive
                                            ? "bg-[#72E2B8] text-[#102D2A] font-semibold"
                                            : "text-gray-300 hover:bg-white/10 hover:text-white"
                                    }`
                                }
                            >
                                <span className="text-lg w-5 text-center">
                                    {item.icon}
                                </span>
                                <span>{item.name}</span>
                            </NavLink>
                        ))}
                    </nav>
                </div>

                {/* Business profile */}
                <div className="mt-auto px-4 pb-6">
                    <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                    {userRole === "owner" && (
                        <div className="w-10 h-10 shrink-0 rounded-full bg-[#72E2B8] flex items-center justify-center text-[#102D2A] font-bold overflow-hidden">
                            {profilePicture ? (
                                <img
                                    className="w-full h-full object-cover"
                                    src={profilePicture}
                                    alt="Business profile"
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

                        <div>
                            {userName ? (
                                <p className="text-sm font-medium">
                                    {userName}
                                </p>
                            ) : (
                                <p className="text-sm font-medium">
                                    My Business
                                </p>
                            )}
                            <p className="text-xs text-gray-400 first-letter:capitalize">{userRole} Account</p>
                        </div>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default OwnerSidebar;
