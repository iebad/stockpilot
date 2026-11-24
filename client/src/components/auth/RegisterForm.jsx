import React, { useState } from 'react'
import api from '../../services/api'

const RegisterForm = () => {
    const registerUser = async (e) => {
        e.preventDefault();

        setError("")
        try {
            const response = await api.post("/register", {
                name : name,
                username : username,
                email : email,
                password : password
            })
        } catch (error) {
            setError(error.response?.data?.message || "Something Went wrong. Please Try Again");
        }
    }

    const [name, setName] = useState("");
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [error, setError] = useState("")

    const inputClass =
        "w-full rounded-xl border border-[#DDEBE5] bg-[#F8FBF9] px-4 py-3 text-sm text-[#163D36] outline-none transition focus:border-[#22B879] focus:ring-2 focus:ring-[#22B879]/15 placeholder:text-[#9AAFA7]";
  return (


        <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8">
                <p className="mb-2 text-sm font-semibold text-[#22B879]">
                    GET STARTED
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-[#06443F]">
                    Create your account
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#71877F]">
                    Start managing your inventory with StockPilot.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={registerUser} className="space-y-5">

                {/* Full Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
                    >
                        Full Name
                    </label>

                    <input
                        type="text"
                        id="name"
                        name="name"
                        placeholder="Enter your full name"
                        autoComplete="name"
                        required
                        className={inputClass}
                        onChange={(e) => {
                            setName(e.target.value)
                        }}
                    />
                </div>
                {/* Username Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
                    >
                        Username
                    </label>

                    <input
                        type="text"
                        id="username"
                        name="username"
                        placeholder="Enter your username"
                        autoComplete="username"
                        required
                        className={inputClass}
                        onChange={(e) => {
                            setUsername(e.target.value)
                        }}
                    />
                </div>

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
                    >
                        Email Address
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="you@example.com"
                        autoComplete="email"
                        required
                        className={inputClass}
                        onChange={(e) => {
                            setEmail(e.target.value)
                        }}
                    />
                </div>

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
                    >
                        Password
                    </label>

                    <input
                        type="password"
                        id="password"
                        name="password"
                        placeholder="Create a password"
                        autoComplete="new-password"
                        minLength={8}
                        required
                        className={inputClass}
                        onChange={(e) => {
                            setPassword(e.target.value)
                        }}
                    />

                    <p className="mt-2 text-xs text-[#91A49C]">
                        Use at least 8 characters.
                    </p>
                </div>

                {/* Terms */}
                <div className="flex items-start gap-3">
                    <input
                        type="checkbox"
                        id="terms"
                        required
                        className="mt-1 h-4 w-4 accent-[#22B879]"
                    />

                    <label
                        htmlFor="terms"
                        className="text-xs leading-5 text-[#71877F]"
                    >
                        I agree to the{" "}
                        <a
                            href="/terms"
                            className="font-semibold text-[#07865A] hover:underline"
                        >
                            Terms of Service
                        </a>{" "}
                        and{" "}
                        <a
                            href="/privacy"
                            className="font-semibold text-[#07865A] hover:underline"
                        >
                            Privacy Policy
                        </a>.
                    </label>
                </div>

                {error && (
                    <p className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full rounded-xl bg-[#06443F] py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#086157] hover:shadow-lg active:scale-[0.98]"
                >
                    Create Account
                </button>

            </form>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-[#71877F]">
                Already have an account?{" "}
                <a
                    href="/login"
                    className="font-bold text-[#07865A] hover:underline"
                >
                    Login
                </a>
            </p>

        </div>
  )
}

export default RegisterForm