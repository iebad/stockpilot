import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen bg-[#f8fafc] flex items-center justify-center px-6">

            <div className="max-w-lg w-full text-center">

                {/* Logo */}
                <Link to="/" className="inline-flex items-center gap-2 mb-12">
                    <div className="w-10 h-10 bg-teal-600 rounded-xl flex items-center justify-center">
                        <span className="text-white font-bold text-xl">S</span>
                    </div>

                    <span className="text-xl font-bold text-slate-900">
                        Stock<span className="text-teal-600">Pilot</span>
                    </span>
                </Link>

                {/* 404 */}
                <div className="relative mb-6">
                    <h1 className="text-[140px] sm:text-[180px] font-extrabold leading-none tracking-tighter text-slate-200 select-none">
                        404
                    </h1>

                    <div className="absolute inset-0 flex items-center justify-center">
                        <div className="bg-teal-50 border border-teal-100 rounded-2xl p-5 shadow-sm">
                            <svg
                                xmlns="http://www.w3.org/2000/svg"
                                width="48"
                                height="48"
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                className="text-teal-600"
                            >
                                <path d="M3 3h18v18H3z" />
                                <path d="M8 8h8" />
                                <path d="M8 12h5" />
                                <path d="M8 16h3" />
                                <path d="m16 14 3 3" />
                                <path d="m19 14-3 3" />
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Content */}
                <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 mb-3">
                    Page not found
                </h2>

                <p className="text-slate-500 leading-relaxed max-w-sm mx-auto mb-8">
                    Looks like this page went out of stock.
                    The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="w-full sm:w-auto px-6 py-3 rounded-xl bg-teal-600 text-white font-medium hover:bg-teal-700 transition-colors shadow-sm shadow-teal-600/20"
                    >
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="w-full sm:w-auto px-6 py-3 rounded-xl border border-slate-200 bg-white text-slate-700 font-medium hover:bg-slate-50 transition-colors"
                    >
                        Go Back
                    </button>
                </div>

                {/* Footer */}
                <p className="text-xs text-slate-400 mt-12">
                    © {new Date().getFullYear()} StockPilot. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default NotFound;