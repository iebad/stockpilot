import RegisterForm from '../../components/auth/RegisterForm'

const RegisterPage = () => {
  return (
    <>
        <main className="flex h-215 items-center justify-center bg-[#F1F8F5] p-4 sm:p-6 lg:p-10">

            <div className="grid w-full max-sm:mt-20 max-w-6xl overflow-hidden sm:h-165 rounded-[28px] bg-white shadow-[0_20px_70px_rgba(6,68,63,0.10)] lg:grid-cols-2 lg:grid-rows-[minmax(0,1fr)]">

                {/* LEFT SIDE - BRANDING */}
                <section className="relative hidden min-h-0 overflow-hidden rounded-2xl m-3 hue-rotate-25 text-white lg:flex lg:flex-col lg:justify-between lg:p-12">
                    <div className='absolute inset-0 overflow-hidden'>
                        <img className='object-cover object-center -scale-x-100 -scale-y-100 pointer-events-none select-none h-full w-full' src="/images/login-left-side.jpg" alt="" />
                    </div>

                    {/* Main Content */}
                    <div className="relative z-10 my-3">
                        <h2 className="max-w-md text-[#f1f1f1] font-semibold leading-[1.2] tracking-tight w-full lg:text-[5vw] xl:text-[4rem]">
                            Your inventory. Your control. One place.
                        </h2>
                    </div>

                    {/* Bottom Content */}
                    <div className="relative z-10 border-t border-white/10 pt-6">
                        <p className="text-xs text-[#A5C5B9]">
                            Simplify your stock. Focus on your business.
                        </p>
                    </div>

                </section>

                {/* RIGHT SIDE - REGISTER FORM */}
                <section className="flex items-center min-h-0 justify-center px-6 py-12 sm:px-12 lg:px-14">

                    <div className="w-full max-w-md">

                        <RegisterForm />

                    </div>

                </section>

            </div>

        </main>

    </>
  )
}

export default RegisterPage