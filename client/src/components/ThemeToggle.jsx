
import { Moon, Sun } from "lucide-react";
import useThemeToggle from "../hooks/useThemeToggle";

const ThemeToggle = ({ className = "" }) => {
    const { theme, handleThemeToggle } = useThemeToggle();

    const isDark = theme === "dark";

    return (
        <button
            type="button"
            onClick={handleThemeToggle}
            aria-label="Toggle theme"
            className={`relative flex w-16.5 h-8 p-1 rounded-full cursor-pointer transition-all duration-300 ${
                isDark
                    ? "bg-zinc-950 border border-zinc-800"
                    : "bg-white border border-zinc-200"
            } ${className}`}
        >
            <div className="flex justify-between items-center w-full relative">

                {/* Moon Icon */}
                <div className="flex justify-center items-center w-6 h-6 z-10">
                    <Moon
                        className={`w-4 h-4 ${
                            isDark ? "text-white" : "text-black"
                        }`}
                        strokeWidth={1.5}
                    />
                </div>

                {/* Sun Icon */}
                <div className="flex justify-center items-center w-6 h-6 z-10">
                    <Sun
                        className={`w-4 h-4 ${
                            isDark ? "text-gray-500" : "text-gray-700"
                        }`}
                        strokeWidth={1.5}
                    />
                </div>

                {/* Sliding Circle */}
                <div
                    className={`absolute left-0 flex justify-center items-center w-6 h-6 rounded-full transition-transform duration-300 ${
                        isDark
                            ? "translate-x-0 bg-zinc-800"
                            : "translate-x-8 bg-gray-200"
                    }`}
                />
            </div>
        </button>
    );
};

export default ThemeToggle;
