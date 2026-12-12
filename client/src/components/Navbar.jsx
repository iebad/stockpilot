import { useState } from "react";
import api from "../services/api";
import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import useThemeToggle from "../hooks/useThemeToggle";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [profile, setProfile] = useState("");
    const [dropdownBtn, setDropdownBtn] = useState(false);
    
    const navigate = useNavigate();

    const { theme , handleThemeToggle} = useThemeToggle();

    const logoutUser = async () => {
        await api.post("/api/logout");
        window.location.reload();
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


    return (
        <header className="sticky top-0 z-50 border-b border-[#DDEBE5] bg-[#F1F8F5]/95 dark:bg-[#06443F] backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center gap-2.5"
                    onClick={closeMenu}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#06443F] dark:bg-white">
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            className="h-6 w-6"
                            xmlns="http://www.w3.org/2000/svg"
                        >
                            <path
                                d="M4 7.5L12 3L20 7.5L12 12L4 7.5Z"
                                fill="#22B879"
                            />
                            <path className="stroke-white dark:stroke-[#06443F]"
                                d="M4 12L12 16.5L20 12"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path className="stroke-white dark:stroke-[#06443F]"
                                d="M4 16.5L12 21L20 16.5"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <span className="text-xl font-bold tracking-tight text-[#06443F] dark:text-white">
                        Stock<span className="text-[#22B879]">Pilot</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-[#49655E] dark:text-[#f5f5f5] transition-colors hover:text-[#22B879]"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {profile && (
                                <button
                                    onClick={handleThemeToggle}
                                    className="rounded-xl border border-gray-200 bg-white px-3 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                                    title="Toggle theme"
                                >
                                    {theme === "light" ? "🌙 Dark Mode" : "☀️ Light Mode"}
                                </button>
                )}

                {/* Desktop Actions */}
                {profile ? (
                <button className="flex gap-4 items-center cursor-pointer hover:bg-gray-200 transition-all px-2 py-2 rounded-2xl"
                    onClick={() => setDropdownBtn(!dropdownBtn)}
                    >
                            {profile.profilePicture ? (
                                <div className="w-10 h-10 overflow-hidden rounded-full">
                                        <img src={profile.profilePicture} alt="" />
                                </div>
                            ) : (
                                ""
                            )}
                        <div className="text-start">
                            <h3 className="text-sm font-medium px-2 first-letter:capitalize dark:text-white">{profile.name}</h3>
                            <h4 className="first-letter:capitalize text-sm bg-green-200 rounded-full px-2">{profile.role} Account</h4>
                        </div>
                    </button>
                ) : (
                <div className="hidden items-center gap-3 md:flex">
                    <a
                        href="/login"
                        className="rounded-xl px-5 py-2.5 text-sm font-semibold text-[#06443F] transition-colors hover:bg-[#E1F0E9]"
                    >
                        Login
                    </a>

                    <a
                        href="/register"
                        className="rounded-xl bg-[#06443F] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-[#086157] hover:shadow-md"
                    >
                        Get Started
                    </a>
                </div>
                )}

<div className={`absolute right-30 top-full mt-3 w-64 bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-50 ${dropdownBtn ? "block" : "hidden"}`}>
    {/* Account Information */}
    <div className="px-4 py-4 bg-gray-50 border-b border-gray-100">
        <p className="text-sm font-semibold text-gray-800">
            {profile.name || "My Account"}
        </p>

        <span className={`inline-block mt-2 px-2.5 py-1 rounded-full text-xs font-medium capitalize ${
            profile.role === "owner"
                ? "bg-green-100 text-green-800"
                : "bg-blue-100 text-blue-800"
        }`}>
            {profile.role === "owner" ? "Business Owner" : `${profile.role} Account`}
        </span>

        {profile.role === "staff" && (
            <p className="text-xs text-gray-500 mt-2">
                Your account access is managed by your owner.
            </p>
        )}
    </div>

    {/* Menu Options */}
    <div className="p-2 space-y-1">
        {profile.role === "owner" && (
            <button
                onClick={() => {
                    navigate("/owner/dashboard");
                    setDropdownBtn(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
                <span className="text-lg">🏠</span>
                Dashboard
            </button>
        )}

        {profile.role === "owner" && (
            <button
                onClick={() => {
                    navigate("/owner/profile");
                    setDropdownBtn(false);
                }}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-gray-700 hover:bg-gray-100 transition-colors"
            >
                <span className="text-lg">👤</span>
                My Profile
            </button>
        )}

        {profile.role === "owner" && (
            <button
                onClick={() => {
                    navigate("/owner/settings");
                    setDropdownBtn(false);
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
                setDropdownBtn(false);
            }}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition-colors"
        >
            <span className="text-lg">↪</span>
            Logout
        </button>

    </div>
</div>

                {/* Mobile Menu Button */}
                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    className="flex h-10 w-10 items-center justify-center rounded-xl text-[#06443F] transition-colors hover:bg-[#E1F0E9] md:hidden"
                    aria-label={isOpen ? "Close menu" : "Open menu"}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                >
                    {isOpen ? (
                        <svg
                            className="h-6 w-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M18 6L6 18M6 6l12 12" />
                        </svg>
                    ) : (
                        <svg
                            className="h-6 w-6"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        </svg>
                    )}
                </button>
            </nav>

            {/* Mobile Navigation */}
            <div
                id="mobile-menu"
                className={`overflow-hidden border-t border-[#DDEBE5] bg-[#F1F8F5] transition-all duration-300 md:hidden ${
                    isOpen
                        ? "max-h-96 opacity-100"
                        : "max-h-0 border-transparent opacity-0"
                }`}
            >
                <div className="space-y-2 px-5 py-5">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={closeMenu}
                            className="block rounded-lg px-4 py-3 text-sm font-medium text-[#49655E] transition-colors hover:bg-[#E1F0E9] hover:text-[#06443F]"
                        >
                            {link.name}
                        </a>
                    ))}

                    <div className="flex flex-col gap-3 border-t border-[#DDEBE5] pt-4">
                        <a
                            href="/login"
                            onClick={closeMenu}
                            className="rounded-xl border border-[#06443F] px-5 py-3 text-center text-sm font-semibold text-[#06443F]"
                        >
                            Login
                        </a>

                        <a
                            href="/register"
                            onClick={closeMenu}
                            className="rounded-xl bg-[#06443F] px-5 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#086157]"
                        >
                            Get Started
                        </a>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Navbar;