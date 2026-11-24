import { useState } from "react";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { name: "Home", href: "#home" },
        { name: "Features", href: "#features" },
        { name: "How It Works", href: "#how-it-works" },
        { name: "About", href: "#about" },
    ];

    const closeMenu = () => setIsOpen(false);

    return (
        <header className="sticky top-0 z-50 border-b border-[#DDEBE5] bg-[#F1F8F5]/95 backdrop-blur-md">
            <nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">

                {/* Logo */}
                <a
                    href="/"
                    className="flex items-center gap-2.5"
                    onClick={closeMenu}
                >
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#06443F]">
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
                            <path
                                d="M4 12L12 16.5L20 12"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                            <path
                                d="M4 16.5L12 21L20 16.5"
                                stroke="white"
                                strokeWidth="2"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>
                    </div>

                    <span className="text-xl font-bold tracking-tight text-[#06443F]">
                        Stock<span className="text-[#22B879]">Pilot</span>
                    </span>
                </a>

                {/* Desktop Navigation */}
                <div className="hidden items-center gap-8 md:flex">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-medium text-[#49655E] transition-colors hover:text-[#22B879]"
                        >
                            {link.name}
                        </a>
                    ))}
                </div>

                {/* Desktop Actions */}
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