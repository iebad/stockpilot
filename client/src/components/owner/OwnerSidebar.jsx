import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api from "../../services/api";

const navigation = [
    { name: "Dashboard", path: "/owner/dashboard", icon: "▦" },
    { name: "Products", path: "/owner/products", icon: "□" },
    { name: "Inventory", path: "/owner/inventory", icon: "▤" },
    { name: "Sales", path: "/owner/sales", icon: "↗" },
    { name: "Analytics", path: "/owner/analytics", icon: "▥" },
    { name: "Profile", path: "/owner/profile", icon: "▥" },
];


const OwnerSidebar = () => {

        const [profilePicture, setprofilePicture] = useState(null);

        useEffect(() => {
            const getProfilePicture = async () => {
                try {
                    const response = await api.get("/api/auth/me");
                    
                    setprofilePicture(response.data.user.profilePicture);
                } catch (error) {
                    console.error(error.message);
                }
            }
        
          return () => {
            getProfilePicture()
          }
        })
        

  return (
    <>
            <aside className="w-64 min-h-screen bg-[#102D2A] text-white flex flex-col">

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
                    {navigation.map((item) => (
                        <NavLink
                            key={item.name}
                            to={item.path}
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

            {/* Bottom navigation */}
            <div className="mt-auto px-4 pb-6">

                <NavLink
                    to="/owner/settings"
                    className={({ isActive }) =>
                        `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                            isActive
                                ? "bg-[#72E2B8] text-[#102D2A]"
                                : "text-gray-300 hover:bg-white/10"
                        }`
                    }
                >
                    <span className="text-lg">⚙</span>
                    Settings
                </NavLink>

                {/* Business profile */}
                <div className="mt-5 p-3 rounded-xl bg-white/5 border border-white/10 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-[#72E2B8] flex items-center justify-center text-[#102D2A] font-bold">
                        {profilePicture &&
                        <img className="w-full h-full object-cover rounded-full" src={`${api.defaults.baseURL}${profilePicture}`} alt="" />
                        }
                    </div>

                    <div>
                        <p className="text-sm font-medium">My Business</p>
                        <p className="text-xs text-gray-400">Owner Account</p>
                    </div>
                </div>

            </div>

        </aside>
    </>
  )
}

export default OwnerSidebar