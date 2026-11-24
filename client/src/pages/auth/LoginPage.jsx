import React from 'react'
import LoginForm from '../../components/auth/LoginForm';

const LoginPage = () => {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#F1F8F5] p-4 sm:p-6 lg:p-10">

            <div className="grid w-full max-w-6xl overflow-hidden rounded-[28px] bg-white shadow-[0_20px_70px_rgba(6,68,63,0.10)] lg:grid-cols-2">

                {/* LEFT SIDE - BRANDING */}
                <section className="relative hidden overflow-hidden bg-[#06443F] p-10 text-white lg:flex lg:flex-col lg:justify-between lg:p-12">

                    {/* Decorative Background */}
                    <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#22B879]/10 blur-2xl" />

                    <div className="absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#22B879]/10 blur-3xl" />

                    {/* Logo */}
                    <div className="relative z-10 flex items-center gap-3">
                        <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#22B879] text-xl font-bold text-[#06443F]">
                            S
                        </div>

                        <h1 className="text-2xl font-bold tracking-tight">
                            Stock<span className="text-[#22B879]">Pilot</span>
                        </h1>
                    </div>

                    {/* Main Content */}
                    <div className="relative z-10 my-12">

                        <p className="mb-4 text-sm font-semibold uppercase tracking-[3px] text-[#55D99C]">
                            Your Business, Under Control
                        </p>

                        <h2 className="max-w-md text-4xl font-bold leading-[1.2] tracking-tight xl:text-5xl">
                            Your inventory. Your control. One place.
                        </h2>

                        <p className="mt-6 max-w-md text-base leading-7 text-[#B9D5CB]">
                            Keep track of your electronics products,
                            monitor stock levels, manage sales, and
                            understand your business performance.
                        </p>

                        {/* Features */}
                        <div className="mt-9 space-y-4">

                            {[
                                "Stay on top of your inventory",
                                "Monitor sales and stock movements",
                                "Make smarter business decisions",
                            ].map((feature) => (
                                <div
                                    key={feature}
                                    className="flex items-center gap-3"
                                >
                                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#22B879]/20 text-sm text-[#55D99C]">
                                        ✓
                                    </span>

                                    <span className="text-sm text-[#D4E8DF]">
                                        {feature}
                                    </span>
                                </div>
                            ))}

                        </div>
                    </div>

                    {/* Bottom Content */}
                    <div className="relative z-10 border-t border-white/10 pt-6">
                        <p className="text-xs text-[#A5C5B9]">
                            Simplify your stock. Focus on your business.
                        </p>
                    </div>

                </section>

                {/* RIGHT SIDE - LOGIN FORM */}
                <section className="flex min-h-150 items-center justify-center px-6 py-12 sm:px-12 lg:px-14">

                    <div className="w-full max-w-md">

                        {/* Mobile Logo */}
                        <div className="mb-10 flex items-center gap-2.5 lg:hidden">

                            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#06443F] text-lg font-bold text-white">
                                S
                            </div>

                            <span className="text-xl font-bold text-[#06443F]">
                                Stock<span className="text-[#22B879]">Pilot</span>
                            </span>

                        </div>

                        <LoginForm />

                    </div>

                </section>

            </div>

        </main>
    );

}

export default LoginPage