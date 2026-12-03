
import { Link } from "react-router-dom";
import {
    Package,
    BarChart3,
    ShoppingCart,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    Menu,
    Boxes,
    TrendingUp,
    ClipboardList
} from "lucide-react";

const LandingPage = () => {

    const features = [
        {
            icon: Package,
            title: "Inventory Management",
            description:
                "Manage your products, quantities and stock levels from one simple dashboard."
        },
        {
            icon: ShoppingCart,
            title: "Sales Tracking",
            description:
                "Record sales, track transactions and automatically update your inventory."
        },
        {
            icon: BarChart3,
            title: "Business Analytics",
            description:
                "Understand your revenue, monitor performance and make smarter decisions."
        },
        {
            icon: ShieldCheck,
            title: "Secure Access",
            description:
                "Keep your business data protected with secure authentication and access."
        }
    ];

    const steps = [
        {
            number: "01",
            title: "Create your account",
            description: "Sign up and set up your business workspace."
        },
        {
            number: "02",
            title: "Add your products",
            description: "Organize your inventory and manage stock quantities."
        },
        {
            number: "03",
            title: "Track your business",
            description: "Record sales and monitor your business performance."
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900">


            {/* Hero Section */}
            <section className="relative overflow-hidden bg-[#F7FAF8]">

                <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#145C48]/10 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 lg:py-32 grid lg:grid-cols-2 gap-16 items-center">

                    <div className="relative z-10">

                        <div className="inline-flex items-center gap-2 bg-[#E8F7F0] text-[#145C48] px-4 py-2 rounded-full text-sm font-semibold mb-7">
                            <span className="w-2 h-2 bg-[#145C48] rounded-full" />
                            Smarter inventory management
                        </div>

                        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-[1.1] tracking-tight">
                            Take control of your
                            <span className="text-[#145C48]"> inventory.</span>
                        </h1>

                        <p className="text-gray-500 text-lg leading-relaxed mt-7 max-w-xl">
                            Manage products, track sales and understand your
                            business performance — all from one simple platform.
                        </p>

                        <div className="flex flex-wrap items-center gap-4 mt-9">

                            <Link
                                to="/register"
                                className="flex items-center gap-3 bg-[#145C48] text-white px-7 py-4 rounded-xl font-semibold hover:bg-[#104B3B] transition shadow-lg shadow-[#145C48]/20"
                            >
                                Get Started
                                <ArrowRight size={19} />
                            </Link>

                            <a
                                href="#features"
                                className="px-7 py-4 rounded-xl border border-gray-200 font-semibold hover:bg-white transition"
                            >
                                Explore Features
                            </a>

                        </div>

                        <div className="flex flex-wrap gap-5 mt-9 text-sm text-gray-500">
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#145C48]" />
                                Easy to use
                            </span>
                            <span className="flex items-center gap-2">
                                <CheckCircle2 size={17} className="text-[#145C48]" />
                                Real-time stock tracking
                            </span>
                        </div>

                    </div>


                    {/* Dashboard Preview */}
                    <div className="relative">

                        <div className="absolute inset-0 bg-[#145C48]/10 blur-3xl rounded-full" />

                        <div className="relative bg-white rounded-3xl border border-gray-200 shadow-2xl p-5 md:p-7">

                            <div className="flex justify-between items-center mb-8">
                                <div>
                                    <p className="text-sm text-gray-400">
                                        Welcome back
                                    </p>
                                    <h3 className="text-xl font-bold mt-1">
                                        Business Overview
                                    </h3>
                                </div>

                                <div className="w-11 h-11 bg-[#E8F7F0] rounded-xl flex items-center justify-center">
                                    <BarChart3 className="text-[#145C48]" />
                                </div>
                            </div>


                            <div className="grid grid-cols-2 gap-4">

                                <div className="bg-[#F8FAF9] p-4 rounded-2xl">
                                    <div className="flex justify-between items-center">
                                        <Package className="text-[#145C48]" size={20} />
                                        <span className="text-xs text-gray-400">Products</span>
                                    </div>
                                    <h3 className="text-3xl font-bold mt-4">248</h3>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Total products
                                    </p>
                                </div>

                                <div className="bg-[#F8FAF9] p-4 rounded-2xl">
                                    <div className="flex justify-between items-center">
                                        <TrendingUp className="text-[#145C48]" size={20} />
                                        <span className="text-xs text-gray-400">Revenue</span>
                                    </div>
                                    <h3 className="text-3xl font-bold mt-4">Rs. 85K</h3>
                                    <p className="text-xs text-gray-400 mt-1">
                                        Example revenue
                                    </p>
                                </div>

                            </div>


                            <div className="mt-5 border border-gray-100 rounded-2xl p-5">

                                <div className="flex justify-between items-center mb-6">
                                    <div>
                                        <h4 className="font-semibold">
                                            Sales Performance
                                        </h4>
                                        <p className="text-xs text-gray-400 mt-1">
                                            Dashboard preview
                                        </p>
                                    </div>

                                    <span className="text-xs bg-[#E8F7F0] text-[#145C48] px-3 py-2 rounded-lg">
                                        Overview
                                    </span>
                                </div>

                                <div className="h-32 flex items-end gap-3">
                                    {[35, 55, 42, 75, 58, 90, 68, 100, 75, 85, 60, 95].map(
                                        (height, index) => (
                                            <div
                                                key={index}
                                                className="flex-1 bg-[#145C48] rounded-t-md opacity-80 hover:opacity-100 transition"
                                                style={{ height: `${height}%` }}
                                            />
                                        )
                                    )}
                                </div>

                                <div className="flex justify-between text-xs text-gray-400 mt-3">
                                    <span>Week 1</span>
                                    <span>Week 2</span>
                                    <span>Week 3</span>
                                    <span>Week 4</span>
                                </div>

                            </div>


                            <div className="mt-5 flex items-center justify-between bg-[#F8FAF9] p-4 rounded-xl">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-lg bg-[#E8F7F0] flex items-center justify-center">
                                        <ClipboardList className="text-[#145C48]" size={20} />
                                    </div>

                                    <div>
                                        <p className="font-semibold text-sm">
                                            Inventory Status
                                        </p>
                                        <p className="text-xs text-gray-400">
                                            Stock monitoring
                                        </p>
                                    </div>
                                </div>

                                <span className="text-[#145C48] font-semibold text-sm">
                                    Active
                                </span>
                            </div>

                        </div>
                    </div>

                </div>
            </section>


            {/* Features */}
            <section id="features" className="py-24 px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="max-w-2xl mx-auto text-center mb-16">

                        <span className="text-sm font-bold text-[#145C48] uppercase tracking-widest">
                            Features
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold mt-4 tracking-tight">
                            Everything your business needs.
                        </h2>

                        <p className="text-gray-500 mt-5 leading-relaxed">
                            Simplify your daily operations with tools designed
                            to keep your inventory and sales organized.
                        </p>

                    </div>


                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="p-7 rounded-2xl border border-gray-200 hover:border-[#145C48]/30 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                                >

                                    <div className="w-12 h-12 rounded-xl bg-[#E8F7F0] flex items-center justify-center mb-6">
                                        <Icon className="text-[#145C48]" size={23} />
                                    </div>

                                    <h3 className="text-lg font-bold">
                                        {feature.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-relaxed mt-3">
                                        {feature.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* How it works */}
            <section id="how-it-works" className="py-24 bg-[#F7FAF8] px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-sm font-bold text-[#145C48] uppercase tracking-widest">
                            Simple process
                        </span>

                        <h2 className="text-4xl md:text-5xl font-bold mt-4">
                            Get started in three steps.
                        </h2>

                        <p className="text-gray-500 mt-5">
                            Start managing your business without complicated workflows.
                        </p>
                    </div>


                    <div className="grid md:grid-cols-3 gap-10">

                        {steps.map((step) => (
                            <div key={step.number} className="relative">

                                <span className="text-5xl font-bold text-[#145C48]/15">
                                    {step.number}
                                </span>

                                <h3 className="text-xl font-bold mt-5">
                                    {step.title}
                                </h3>

                                <p className="text-gray-500 mt-3 leading-relaxed">
                                    {step.description}
                                </p>

                            </div>
                        ))}

                    </div>

                </div>
            </section>


            {/* CTA */}
            <section className="px-6 lg:px-8 py-24">

                <div className="max-w-7xl mx-auto bg-[#145C48] rounded-3xl px-8 py-16 md:p-20 text-center relative overflow-hidden">

                    <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative z-10">

                        <h2 className="text-4xl md:text-5xl font-bold text-white">
                            Ready to take control?
                        </h2>

                        <p className="text-white/70 mt-5 max-w-xl mx-auto leading-relaxed">
                            Bring your inventory, sales and business insights
                            together with StockPilot.
                        </p>

                        <Link
                            to="/register"
                            className="inline-flex items-center gap-3 bg-white text-[#145C48] px-8 py-4 rounded-xl font-bold mt-9 hover:bg-gray-100 transition"
                        >
                            Get Started Today
                            <ArrowRight size={19} />
                        </Link>

                    </div>

                </div>

            </section>

        </div>
    );
};

export default LandingPage;
