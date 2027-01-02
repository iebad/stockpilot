import React, { useState } from 'react'
import api from '../../services/api'
import { useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const RegisterForm = () => {
    const registerUser = async (e) => {
        e.preventDefault();

        setError("")
        try {
            const response = await api.post("/api/register", {
                name : name,
                email : email,
                password : password
            });
        navigate("/owner")
        } catch (error) {
            setError(error.response?.data?.message || "Email Already Exist");
        }
    }

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);
    const navigate = useNavigate();

    const [error, setError] = useState("")

    const inputClass =
        "w-full rounded-xl bg-[#f1f1f1] px-4 py-3 text-sm text-[#163D36] outline-none transition focus:border-[#22B879] placeholder:text-[#9AAFA7]";
  return (


        <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8 flex flex-col max-sm:items-center max-sm:text-center">
            <span className="text-sm w-fit font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
                    Get Started
            </span>

                <h2 className="text-3xl mt-5 font-bold tracking-tight text-[#050505]">
                    Create your account
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Start managing your inventory with StockPilot.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={registerUser} className="space-y-5">

                {/* Full Name */}
                <div>
                    <label
                        htmlFor="name"
                        className="mb-2 block text-sm font-semibold text-[#050505]"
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

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-[#050505]"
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


                {error && (
                    <p className="rounded-lg text-sm text-red-600">
                        {error}
                    </p>
                )}

                {/* Password */}
                <div>
                    <label
                        htmlFor="password"
                        className="mb-2 block text-sm font-semibold text-[#050505]"
                    >
                        Password
                    </label>

                <div className='relative'>
                    <input
                        type={showPassword ? "text" : "password"}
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
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Hide password" : "Show password"}
                      className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500 hover:text-gray-700"
                    >
                      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                    </button>
                </div>
                    <p className="mt-2 text-xs text-gray-400">
                        Use at least 8 characters.
                    </p>
                </div>

                {/* Terms */}
                <div className="items-start gap-3">

                    <label
                        htmlFor="terms"
                        className="text-[13px] text-[#050505] gap-1 items-start flex max-sm:flex-col"
                    >
                    <div className='flex items-center'>
                    <input
                        type="checkbox"
                        id="terms"
                        required
                        className="peer sr-only"
                    />
                    <span className="flex h-3 w-3 mr-1 items-center justify-center rounded bg-[#f1f1f1] text-transparent transition-all duration-200 group-hover:border-[#019c59] peer-checked:border-[#019c59] peer-checked:bg-[#019c59] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#22B879]/50">
                      <svg
                        viewBox="0 0 12 10"
                        fill="none"
                        className="h-2.5 w-2.5 stroke-current stroke-2"
                      >
                        <path d="M1 5.2L4.2 8.4L11 1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </span>
                        I agree to the
                    </div>
                    <div className='flex gap-1'>
                        <a
                            href="/terms"
                            className="font-semibold text-[#019c59] hover:underline"
                        >
                            Terms of Service
                        </a>
                        and
                        <a
                            href="/privacy"
                            className="font-semibold text-[#019c59] hover:underline"
                        >
                            Privacy Policy
                        </a>
                    </div>
                    </label>
                </div>


                {/* Submit */}
                <button
                    type="submit"
                    className="flex w-full justify-center items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                >
                    Create Account
                </button>

            </form>

            {/* Login Link */}
            <p className="mt-7 text-center text-sm text-[#71877F]">
                Already have an account?{" "}
                <a
                    href="/login"
                    className="font-bold text-[#019c59] hover:underline"
                >
                    Login
                </a>
            </p>

        </div>
  )
}

export default RegisterForm