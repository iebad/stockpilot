import { useState } from "react";
import api from "../services/api";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { NavLink } from "react-router-dom";
import { motion, LayoutGroup, easeInOut} from "framer-motion";
import {
    Settings,
    LayoutDashboard,
    LogOut,
    User
} from "lucide-react";
import { createPortal } from "react-dom";



const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [profile, setProfile] = useState("");
    const [dropdownBtn, setDropdownBtn] = useState(false);
    const [logoutConfirmBtn, setLogoutConfirmBtn] = useState(false);
    const [error, setError] = useState("");

    const navigate = useNavigate();


    const menuItems = [
        {
            label: "Dashboard",
            href: "/owner/dashboard",
            icon: <LayoutDashboard className="w-4 h-4 text-[#050505] dark:text-[#f1f1f1]" />,
            show: profile?.role === "owner",
        },
        {
            label: "My Profile",
            href: "/owner/profile",
            icon: <User className="w-4 h-4 text-[#050505] dark:text-[#f1f1f1]" />,
            show: profile?.role === "owner",
        },
        {
            label: "Settings",
            href: "/owner/settings",
            icon: <Settings className="w-4 h-4 text-[#050505] dark:text-[#f1f1f1]" />,
            show: profile?.role === "owner",
        },
    ];

    const handleNavigation = (path) => {
        navigate(path);
        setDropdownBtn(false);
    };

    const handleLogout = () => {
        logoutUser();
        setDropdownBtn(false);
    };


    const logoutUser = async () => {
        setError("");
        try {
            const response = await api.post("/api/logout");
            window.location.reload();
        } catch (error) {
            setError("Something Went Wrong");
        }
    }
    
    useEffect(() => {
        const getProfile = async () => {
            try {
              const response = await api.get("/api/auth/me");
              setProfile(response.data.user);
            } catch (error) {
              console.error(error.message);
            }
        }
    
      getProfile();
      
    }, [])
    
    const navLinks = [
        { name: "Home", href: "/" },
        { name: "Features", href: "/features" },
        { name: "About", href: "/about" },
        { name: "Contact", href: "/contact" },
    ];

    const closeMenu = () => setIsOpen(false);
    const closeDropdown = () => setDropdownBtn(false);

    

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

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex top-5 left-5 h-10 w-10 absolute z-50 items-center justify-center rounded-xl text-[#019c59] transition-colors hover:bg-[#E1F0E9] md:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    <span className="relative flex h-3 w-6 items-center justify-center">

                        {/* Top Line */}
                        <motion.span
                            className="absolute h-0.5 w-6 rounded-full bg-current"
                            animate={{
                                top: isOpen ? "50%" : "0%",
                                rotate: isOpen ? 45 : 0,
                                y: isOpen ? "-50%" : 0,
                            }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        />

                        {/* Bottom Line */}
                        <motion.span
                            className="absolute h-0.5 w-6 rounded-full bg-current"
                            animate={{
                                top: isOpen ? "50%" : "100%",
                                rotate: isOpen ? -45 : 0,
                                y: isOpen ? "-50%" : "-100%",
                            }}
                            transition={{ duration: 0.3, ease: "easeInOut" }}
                        />

                    </span>
                </button>
        <header className="sticky top-0 w-full z-30">
            <nav className="mx-auto absolute flex w-full backdrop-blur-md items-center justify-between md:justify-around px-5 py-4 lg:px-8">

                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center gap-2"
                    onClick={closeMenu}
                >
                <img className="hidden md:flex size-10" src="/images/stockpilot-icon.png" alt="StockPilot Image" />
                <div className="stockpilot md:flex hidden text-xl sm:text-2xl tracking-tighter text-[#050505] dark:text-[#f1f1f1]">stockpilot</div>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-2 md:flex bg-[#050505] dark:bg-[#f1f1f1] rounded-full py-1 px-1">
                    <LayoutGroup>
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.href}
                                end={link.href === "/"}
                                className="relative rounded-full px-5 py-3 text-[13px] font-light transition-colors "
                            >
                                {({ isActive }) => (
                                    <>
                                        {isActive && (
                                            <motion.span
                                                layoutId="active-nav-pill"
                                                className="absolute inset-0 rounded-full bg-[#019c59]"
                                                transition={{
                                                    type: "tween",
                                                    duration : 0.3,
                                                    ease : easeInOut
                                                }}
                                            />
                                        )}

                                        <span
                                            className={`relative z-10 ${
                                                isActive
                                                    ? "text-[#f1f1f1] dark:text-[#050505] font-medium"
                                                    : "text-[#f1f1f1] dark:text-[#050505]"
                                            }`}
                                        >
                                            {link.name}
                                        </span>
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </LayoutGroup>
                </div>

<div>
                {/* Desktop Actions */}
                {profile ? (
                <button className={`flex gap-4 relative items-center cursor-pointer rounded-full ${dropdownBtn == true ? "border border-[#019c59] p-0.5" : "border border-[#707070] p-0.5"}`}
                type="button"
                    onClick={() => setDropdownBtn(!dropdownBtn)}
                    >
                            {profile.profilePicture ? (
                                <div className="w-10 h-10 overflow-hidden rounded-full">
                                        <img src={profile.profilePicture} alt="" />
                                </div>
                            ) : (
                                ""
                            )}
                    </button>
                ) : (
                <div className="items-center gap-3 flex">
                    <a
                        href="/login"
                        className="rounded-full px-5 py-2.5 text-sm font-normal text-[#06443F] transition-colors hover:bg-[#019c5915] lg:flex hidden"
                    >
                        Login
                    </a>

                    <a
                        href="/register"
                        className="rounded-full bg-[#019c59] px-5 py-2.5 text-sm font-normal text-white shadow-sm transition-all hover:bg-[#00854b] hover:shadow-md flex"
                    >
                        Get Started
                    </a>
                </div>
                )}
            <div className="absolute ml-15 top-18">

            {/* Dropdown */}
            <div
                className={`absolute right-0 top-full mt-3 w-64 p-2 bg-white/95 dark:bg-zinc-900 backdrop-blur-sm border border-zinc-200/60 dark:border-zinc-800/60 rounded-2xl shadow-xl shadow-zinc-900/5 dark:shadow-zinc-950/20 z-20 transition-all duration-200 origin-top-right ${
                    dropdownBtn
                        ? "opacity-100 scale-100 visible"
                        : "opacity-0 scale-95 invisible pointer-events-none"
                }`}
            >

                {/* Account Information */}
                <div className="px-3 py-3 mb-2 bg-zinc-50 dark:bg-zinc-800/50 rounded-xl">
                    <p className="text-sm font-semibold text-zinc-900 dark:text-zinc-100 first-letter:capitalize">
                        {profile?.name || "My Account"}
                    </p>

                    <span
                        className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
                            profile?.role === "owner"
                                ? "bg-green-100 text-green-800 dark:bg-green-500/10 dark:text-green-400"
                                : "bg-blue-100 text-blue-800 dark:bg-blue-500/10 dark:text-blue-400"
                        }`}
                    >
                        {profile?.role === "owner"
                            ? "Business Owner"
                            : `${profile?.role || "User"} Account`}
                    </span>

                    {profile?.role === "staff" && (
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-2">
                            Your account access is managed by your owner.
                        </p>
                    )}
                </div>

                {/* Menu Options */}
                <div className="space-y-1">
                    {menuItems
                        .filter((item) => item.show)
                        .map((item) => (
                            <button
                                key={item.label}
                                type="button"
                                onClick={() => handleNavigation(item.href)}
                                className="w-full flex items-center gap-3 p-3 hover:bg-zinc-100/80 dark:hover:bg-zinc-800/60 rounded-xl transition-all duration-200 cursor-pointer group border border-transparent hover:border-zinc-200/50 dark:hover:border-zinc-700/50"
                            >
                                {item.icon}

                                <span className="text-sm font-medium text-zinc-900 dark:text-zinc-100 tracking-tight">
                                    {item.label}
                                </span>
                            </button>
                        ))}
                </div>

                <div className="my-2 border-t border-zinc-200 dark:border-zinc-800" />

                {/* Logout */}
                <button
                    type="button"
                    onClick={() => {
                        setLogoutConfirmBtn(true)
                    }}
                    className="w-full flex items-center gap-3 p-3 duration-200 bg-red-500/10 rounded-xl hover:bg-red-500/20 cursor-pointer border border-transparent hover:border-red-500/30 transition-all group"
                >
                    <LogOut className="w-4 h-4 text-red-500 group-hover:text-red-600" />

                    <span className="text-sm font-medium text-red-500 group-hover:text-red-600">
                        Logout
                    </span>
                </button>
            </div>
        </div>

</div>





            </nav>

            {/* Mobile Navigation */}
            <div
                id="mobile-menu"
                className={`overflow-hidden z-40 py-20 top-0 h-screen border-t absolute w-full border-[#DDEBE5] dark:bg-[#050505] bg-[#F1F8F5] md:hidden ${
                    isOpen
                        ? "max-w-full transition-all duration-500"
                        : "border-transparent max-w-0 transition-all duration-500"
                }`}
            >
                <div className="space-y-2 px-5 py-5">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                            className="block rounded-lg px-4 py-3 text-xl font-medium text-[#050505] dark:text-[#f1f1f1] transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}

                </div>
            </div>
        </header>
        </>
    );
};

export default Navbar;