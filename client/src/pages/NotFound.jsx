import { Link } from "react-router-dom";

function NotFound() {
    return (
        <div className="min-h-screen bg-[#f1f1f1] dark:bg-[#050505] flex items-center justify-center px-6">

            <div className="w-full text-center">

                {/* Logo */}
                <Link to="/" className="inline-flex items-center gap-2 mb-12">
                {/* Logo */}
                <img className="hidden md:flex size-10" src="/images/stockpilot-icon.png" alt="StockPilot Image" />
                <div className="stockpilot md:flex hidden text-xl sm:text-2xl tracking-tighter text-[#050505] dark:text-[#f1f1f1]">stockpilot</div>
                </Link>

                {/* 404 */}
                <div className="relative mb-6">
                    <h1 className="text-[140px] sm:text-[240px] stockpilot font-extrabold leading-none tracking-tighter from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr bg-clip-text text-transparent select-none">
                        404
                    </h1>
                </div>

                {/* Content */}
                <h2 className="text-2xl sm:text-3xl font-bold text-[#050505] dark:text-[#f1f1f1] mb-3">
                    Page not found
                </h2>

                <p className="text-slate-500 font-light text-sm leading-relaxed max-w-sm mx-auto mb-8">
                    Looks like this page went out of stock.
                    The page you're looking for doesn't exist
                    or may have been moved.
                </p>

                {/* Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                    <Link
                        to="/"
                        className="flex items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                    >
                        Back to Home
                    </Link>

                    <button
                        onClick={() => window.history.back()}
                        className="w-full sm:w-auto px-6 py-3 rounded-full cursor-pointer border dark:border-zinc-800 border-slate-200 text-slate-500 font-light dark:hover:bg-zinc-950 hover:bg-slate-50 transition-colors"
                    >
                        Go Back
                    </button>
                </div>

                {/* Footer */}
                <p className="text-xs text-slate-500 mt-12">
                    © {new Date().getFullYear()} StockPilot. All rights reserved.
                </p>

            </div>
        </div>
    );
}

export default NotFound;