import api from '../../services/api'
import { Eye, EyeOff } from "lucide-react";
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const LoginForm = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const navigate = useNavigate();
  
    const loginUser = async (e) => {
        e.preventDefault();
        setError("");
        try {
          
          const response = await api.post('/api/login', {
            email,
            password,
            rememberMe
          });


          navigate("/owner");

          window.location.reload();
          
        } catch (error) {
          setError("Invalid Credentials");
        }
    };
  
    const inputClass =
        "w-full rounded-xl bg-[#f1f1f1] px-4 py-3 text-sm text-[#163D36] outline-none transition focus:border-[#22B879] placeholder:text-[#9AAFA7]";

    return (
        <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8 flex flex-col max-sm:items-center max-sm:text-center">
            <span className="text-sm w-fit font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
              Welcome Back
            </span>

                <h2 className="text-3xl mt-5 font-bold tracking-tight text-[#050505]">
                    Login to your account
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                    Welcome back! Please enter your details.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={loginUser} className="space-y-5">

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-[#050505]"
                    >
                        Email
                    </label>

                    <input
                        type="email"
                        id="email"
                        name="email"
                        placeholder="email"
                        autoComplete="email"
                        required
                        className={inputClass}
                        onChange={(e) => {
                          setEmail(e.target.value);
                        }}
                    />
                </div>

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
                        placeholder="password"
                        autoComplete="current-password"
                        required
                        className={inputClass}
                        onChange={(e) => {
                          setPassword(e.target.value);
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
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex flex-wrap items-center justify-center sm:justify-between gap-3">

                    <div className="flex cursor-pointer items-center gap-2">
                        <label
                        className="text-sm text-[#050505] flex gap-2 items-center">
                        <input
                            type="checkbox"
                            name="rememberMe"
                            checked={rememberMe}
                            onChange={(e) => {
                                setRememberMe(e.target.checked);
                            }}
                            className="peer sr-only"
                        />
                          <span className="flex h-4 w-4 items-center justify-center rounded bg-[#f1f1f1] text-transparent transition-all duration-200 group-hover:border-[#019c59] peer-checked:border-[#019c59] peer-checked:bg-[#019c59] peer-checked:text-white peer-focus-visible:ring-2 peer-focus-visible:ring-[#22B879]/50">
                              <svg
                                viewBox="0 0 12 10"
                                fill="none"
                                className="h-2.5 w-2.5 stroke-current stroke-2"
                              >
                                <path d="M1 5.2L4.2 8.4L11 1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </span>
                            Remember me
                        </label>
                    </div>

                    <Link
                        to="/forgot-password"
                        className="text-sm font-semibold text-[#019c59] hover:underline"
                    >
                        Forgot password?
                    </Link>

                </div>
                {error && (
                  <p className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    className="flex w-full justify-center items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                >
                    Login
                </button>

            </form>

            {/* Register Link */}
            <p className="mt-7 text-center text-sm text-[#71877F]">
                Don't have an account?{" "}
                <a
                    href="/register"
                    className="font-bold text-[#019c59] hover:underline"
                >
                    Create account
                </a>
            </p>

        </div>
    );
}

export default LoginForm