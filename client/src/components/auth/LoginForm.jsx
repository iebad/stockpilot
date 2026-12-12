import api from '../../services/api'
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const LoginForm = () => {

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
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
        "w-full rounded-xl border border-[#DDEBE5] bg-[#F8FBF9] px-4 py-3 text-sm text-[#163D36] outline-none transition focus:border-[#22B879] focus:ring-2 focus:ring-[#22B879]/15 placeholder:text-[#9AAFA7]";

    return (
        <div className="w-full max-w-md">

            {/* Heading */}
            <div className="mb-8">
                <p className="mb-2 text-sm font-semibold text-[#22B879]">
                    WELCOME BACK
                </p>

                <h2 className="text-3xl font-bold tracking-tight text-[#06443F]">
                    Login to your account
                </h2>

                <p className="mt-2 text-sm leading-6 text-[#71877F]">
                    Welcome back! Please enter your details.
                </p>
            </div>

            {/* Form */}
            <form onSubmit={loginUser} className="space-y-5">

                {/* Email */}
                <div>
                    <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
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
                        className="mb-2 block text-sm font-semibold text-[#244D43]"
                    >
                        Password
                    </label>

                    <input
                        type="password"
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
                </div>

                {/* Remember Me & Forgot Password */}
                <div className="flex flex-wrap items-center justify-between gap-3">

                    <div className="flex cursor-pointer items-center gap-2">
                        <input
                            type="checkbox"
                            name="rememberMe"
                            checked={rememberMe}
                            onChange={(e) => {
                                setRememberMe(e.target.checked);
                            }}
                            className="h-4 w-4 accent-[#22B879]"
                        />

                        <label
                        htmlFor='rememberMe'
                        className="text-sm text-[#71877F]">
                            Remember me
                        </label>
                    </div>

                    <a
                        href="/forgot-password"
                        className="text-sm font-semibold text-[#07865A] hover:underline"
                    >
                        Forgot password?
                    </a>

                </div>
                {error && (
                  <p className='rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600'>
                    {error}
                  </p>
                )}

                {/* Submit */}
                <button
                    type="submit"
                    className="w-full rounded-xl bg-[#06443F] py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#086157] hover:shadow-lg active:scale-[0.98]"
                >
                    Login
                </button>

            </form>

            {/* Register Link */}
            <p className="mt-7 text-center text-sm text-[#71877F]">
                Don't have an account?{" "}
                <a
                    href="/register"
                    className="font-bold text-[#07865A] hover:underline"
                >
                    Create account
                </a>
            </p>

        </div>
    );
}

export default LoginForm