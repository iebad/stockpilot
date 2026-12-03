
import { Link } from "react-router-dom";
import { Boxes, ArrowUpRight } from "lucide-react";

const Footer = () => {
    return (
        <footer className="bg-[#0D241D] text-white">

            <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-10">

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-14 border-b border-white/10">

                    {/* Brand */}
                    <div className="lg:col-span-2">

                        <Link to="/" className="flex items-center gap-3 w-fit">
                            <div className="w-11 h-11 bg-[#145C48] rounded-xl flex items-center justify-center">
                                <Boxes size={25} />
                            </div>

                            <span className="text-2xl font-bold tracking-tight">
                                Stock<span className="text-[#65C6A3]">Pilot</span>
                            </span>
                        </Link>

                        <p className="text-gray-400 text-sm leading-7 mt-6 max-w-sm">
                            Simplify inventory management, track sales,
                            and understand your business performance
                            with everything in one place.
                        </p>

                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="font-semibold text-white mb-6">
                            Quick Links
                        </h3>

                        <ul className="space-y-4 text-sm text-gray-400">
                            <li>
                                <Link to="/" className="hover:text-[#65C6A3] transition">
                                    Home
                                </Link>
                            </li>

                            <li>
                                <a href="/#features" className="hover:text-[#65C6A3] transition">
                                    Features
                                </a>
                            </li>

                            <li>
                                <a href="/#how-it-works" className="hover:text-[#65C6A3] transition">
                                    How It Works
                                </a>
                            </li>
                        </ul>
                    </div>

                    {/* Account */}
                    <div>
                        <h3 className="font-semibold text-white mb-6">
                            Account
                        </h3>

                        <ul className="space-y-4 text-sm text-gray-400">
                            <li>
                                <Link to="/login" className="hover:text-[#65C6A3] transition">
                                    Login
                                </Link>
                            </li>

                            <li>
                                <Link to="/register" className="hover:text-[#65C6A3] transition">
                                    Create Account
                                </Link>
                            </li>

                            <li>
                                <Link
                                    to="/register"
                                    className="inline-flex items-center gap-2 text-[#65C6A3] hover:text-white transition"
                                >
                                    Get Started <ArrowUpRight size={15} />
                                </Link>
                            </li>
                        </ul>
                    </div>

                </div>

                {/* Bottom Footer */}
                <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">

                    <p className="text-sm text-gray-500">
                        © {new Date().getFullYear()} StockPilot. All rights reserved.
                    </p>

                    <p className="text-sm text-gray-500">
                        Built for smarter business management.
                    </p>

                </div>

            </div>

        </footer>
    );
};

export default Footer;
