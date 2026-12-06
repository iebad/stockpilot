
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../../services/api";

const ForgotPassword = () => {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            await api.post("/api/forgot-password", { email });

            navigate("/verify-otp", {
                state: { email }
            });

        } catch (error) {
            setMessage(
                error.response?.data?.Message ||
                "Something went wrong. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                <h1 className="text-2xl font-bold text-gray-900">
                    Forgot Password?
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Enter your registered email address. We'll send you
                    an OTP to reset your password.
                </p>

                {message && (
                    <p className="mt-4 text-sm text-red-500">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Email Address
                        </label>

                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#145C48] py-3 font-semibold text-white transition hover:bg-[#104b3b] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Sending OTP..." : "Send OTP"}
                    </button>

                </form>

                <Link
                    to="/login"
                    className="mt-6 block text-center text-sm font-medium text-[#145C48] hover:underline"
                >
                    Back to Login
                </Link>

            </div>
        </div>
    );
};

export default ForgotPassword;