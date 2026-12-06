import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";

const ResetPassword = () => {
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const location = useLocation();
    const navigate = useNavigate();

    const resetToken = location.state?.resetToken;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage("");

        if (newPassword !== confirmPassword) {
            return setMessage("Passwords do not match.");
        }

        try {
            setLoading(true);

            await api.post("/api/reset-password", {
                resetToken,
                newPassword
            });

            navigate("/login", {
                state: {
                    message: "Password reset successfully. Please login with your new password."
                }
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

    if (!resetToken) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                        Invalid Reset Session
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Please verify your OTP again.
                    </p>

                    <Link
                        to="/forgot-password"
                        className="mt-4 inline-block font-medium text-[#145C48] hover:underline"
                    >
                        Start Again
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                <h1 className="text-2xl font-bold text-gray-900">
                    Reset Password
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Create a new password for your account.
                </p>

                {message && (
                    <p className="mt-4 text-sm text-red-500">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            New Password
                        </label>

                        <input
                            type="password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            required
                            minLength={8}
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                        />
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            Confirm New Password
                        </label>

                        <input
                            type="password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Confirm new password"
                            required
                            minLength={8}
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-[#145C48] py-3 font-semibold text-white transition hover:bg-[#104b3b] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Updating Password..." : "Reset Password"}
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

export default ResetPassword;