
import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";
import api from "../../services/api";
import { createPortal } from "react-dom";
import { ChartNoAxesColumn, LayoutDashboard, LogOut, Package, Settings2, SquarePaddingLeft, TrendingUp, UserGroup } from "lucide-react";

const navigation = [
    { name: "Dashboard", path: "/owner/dashboard", icon: LayoutDashboard },
    { name: "Products", path: "/owner/products", icon: Package },
    { name: "Sales", path: "/owner/sales", icon: TrendingUp },
    { name: "Analytics", path: "/owner/analytics", icon: ChartNoAxesColumn },
    { name: "Staff", path: "/owner/staff", icon: UserGroup }
];

const OwnerSidebar = () => {
    const [profilePicture, setProfilePicture] = useState(null);
    const [userName, setUserName] = useState("");
    const [isOpen, setIsOpen] = useState(false);
    const [userRole, setUserRole] = useState("");
    const [permissions, setPermissions] = useState([]);
    const [error, setError] = useState("");
    const [logoutConfirmBtn, setLogoutConfirmBtn] = useState(false);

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

        useEffect(() => {
        document.body.style.overflow = logoutConfirmBtn ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [logoutConfirmBtn]);

    const filteredNavigation = navigation.filter((item) => {
    if (userRole === "owner" || userRole === "admin") return true;

    if (item.name === "Products") return permissions.includes("products");
    if (item.name === "Sales") return permissions.includes("sales");
    if (item.name === "Analytics") return permissions.includes("analytics");

    return false;
    });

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
        <>
{logoutConfirmBtn &&
  createPortal(
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4">
      <div
        onClick={() => setLogoutConfirmBtn(false)}
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
      />
      <div className="relative z-10 flex h-60 w-80 flex-col justify-center rounded-4xl bg-white text-black shadow-2xl">
        {error ? (
          <p className="mx-5 text-center text-sm text-red-600">{error}</p>
        ) : (
        <>
        <h2 className="text-center text-red-600 text-2xl mt-5">
            Logout
        </h2>
        <p className="text-center text-[#050505] my-4">Are you sure you want to logout?</p>
        <button
          type="button"
          onClick={logoutUser}
          className=" cursor-pointer border-t border-[#f1f1f1] hover:bg-[#f1f1f1] text-[#050505] py-5"
        >
          Confirm
        </button>
        <button
          type="button"
          onClick={() => setLogoutConfirmBtn(false)}
          className=" cursor-pointer border-t border-[#f1f1f1] rounded-b-4xl hover:bg-[#f1f1f1] text-[#050505] py-5"
        >
          Cancel
        </button>
        </>    
        )}
      </div>
    </div>,
    document.body
  )}
            {/* Mobile menu button */}
            {createPortal(

                <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden fixed top-7.25 left-8 dark:text-[#050505] text-[#f1f1f1] bg-[#019c59] p-2 rounded-full"
                >
                    <SquarePaddingLeft size={25}/>
            </button>,
            document.body
            )}

            {/* Mobile overlay */}
            {isOpen && (
                <div
                    onClick={() => setIsOpen(false)}
                    onTouchMove={() => setIsOpen(false)}
                    onWheel={() => setIsOpen(false)}
                    className="md:hidden fixed inset-0 bg-black/50 z-40"
                />
            )}

            {/* Sidebar */}
            {createPortal(
            <aside
                className={`
                    overflow-y-auto
                    scrollbar-thin
                    scrollbar-thumb-[#019c59]
                    fixed inset-3 z-50
                    w-64 rounded-4xl
                    bg-white dark:bg-zinc-950 text-white
                    flex flex-col
                    transition-transform duration-600 ease-in-out
                    ${isOpen ? "translate-x-0" : "-translate-x-110"}
                    md:translate-x-0
                `}
            >

                {/* Logo */}
                <a href="/" className="flex items-center px-6 py-7 gap-2">
                    <img className="size-8" src="/images/stockpilot-icon.png" alt="StockPilot Icon" />
                    <div className="stockpilot flex text-xl sm:text-[23px] tracking-tighter text-[#050505] dark:text-[#f1f1f1]">
                        stockpilot
                    </div>
                </a>

                {/* Navigation */}
                <div className="px-4 py-7">
                    <p className="text-xs text-gray-500 uppercase tracking-widest px-3 mb-4">
                        Workspace
                    </p>

                    <nav className="space-y-1">
                        {filteredNavigation.map((item) => {
                            const Icon = item.icon;
                            return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.path === "/"}
                                onClick={() => setIsOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                                        isActive
                                            ? "bg-[#019c59] text-[#f1f1f1] shadow-lg"
                                            : "text-gray-500 hover:bg-black/5 dark:hover:bg-white/5 dark:hover:text-[#f1f1f1] hover:text-[#050505]"
                                    }`
                                }
                            >

                                    <Icon size={18} className="shrink-0"/>
                                    <span>{item.name}</span>

                            </NavLink>
                        );
})}
                    </nav>
                </div>

                {/* Business profile */}
                <div className="mt-auto flex flex-col items-start px-4 pb-6 space-y-1">
                    <p className="text-xs text-gray-500 uppercase tracking-widest px-3 mb-4">
                        General
                    </p>
                    <NavLink
                    to="/owner/settings"
                    className={({ isActive }) =>
                     `flex items-center gap-3 px-4 py-3 rounded-2xl w-full transition-all ${
                         isActive
                             ? "bg-[#019c59] text-[#f1f1f1] shadow-lg"
                             : "text-gray-500 hover:bg-black/5 dark:hover:bg-white/5 dark:hover:text-[#f1f1f1] hover:text-[#050505]"
                     }`}
                    >
                        <Settings2 size={18}/>
                        Settings</NavLink>
                    <button onClick={() => {
                        setLogoutConfirmBtn(true)
                    }}
                    className="hover:text-red-500 hover:bg-red-100 dark:hover:bg-red-950 rounded-2xl text-gray-500 w-full flex gap-3 py-3 px-4 cursor-pointer">
                        <LogOut size={18}/>
                        Logout
                    </button>
                </div>
            </aside>,
            document.body
            )}

        </>
    );
};

export default OwnerSidebar;
