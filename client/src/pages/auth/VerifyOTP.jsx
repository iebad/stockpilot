import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import api from "../../services/api";

const VerifyOTP = () => {
    const [otp, setOtp] = useState("");
    const [loading, setLoading] = useState(false);
    const [message, setMessage] = useState("");

    const location = useLocation();
    const navigate = useNavigate();

    const email = location.state?.email;

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await api.post("/api/verify-reset-otp", {
                email,
                otp
            });

            const resetToken = response.data.resetToken;

            navigate("/reset-password", {
                state: { resetToken }
            });

        } catch (error) {
            setMessage(
                error.response?.data?.Message ||
                "Invalid OTP. Please try again."
            );
        } finally {
            setLoading(false);
        }
    };

    if (!email) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-gray-900">
                        Email not found
                    </h2>
                    <p className="mt-2 text-sm text-gray-500">
                        Please start the password reset process again.
                    </p>
                    <Link
                        to="/forgot-password"
                        className="mt-4 inline-block font-medium text-[#145C48] hover:underline"
                    >
                        Back to Forgot Password
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
            <div className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">

                <h1 className="text-2xl font-bold text-gray-900">
                    Verify OTP
                </h1>

                <p className="mt-2 text-sm text-gray-500">
                    Enter the 6-digit OTP sent to:
                </p>

                <p className="mt-1 text-sm font-semibold text-gray-800">
                    {email}
                </p>

                {message && (
                    <p className="mt-4 text-sm text-red-500">
                        {message}
                    </p>
                )}

                <form onSubmit={handleSubmit} className="mt-6 space-y-5">

                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-700">
                            One-Time Password
                        </label>

                        <input
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            value={otp}
                            onChange={(e) =>
                                setOtp(e.target.value.replace(/\D/g, ""))
                            }
                            placeholder="Enter 6-digit OTP"
                            required
                            className="w-full rounded-xl border border-gray-300 px-4 py-3 text-center text-lg tracking-[0.5em] outline-none focus:border-[#145C48] focus:ring-2 focus:ring-[#145C48]/10"
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading || otp.length !== 6}
                        className="w-full rounded-xl bg-[#145C48] py-3 font-semibold text-white transition hover:bg-[#104b3b] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Verifying..." : "Verify OTP"}
                    </button>

                </form>

                <Link
                    to="/forgot-password"
                    className="mt-6 block text-center text-sm font-medium text-[#145C48] hover:underline"
                >
                    Back
                </Link>

            </div>
        </div>
    );
};

export default VerifyOTP;