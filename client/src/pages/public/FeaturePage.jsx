import { Link } from "react-router-dom";
import {
    Package,
    ShoppingCart,
    BarChart3,
    ShieldCheck,
    Boxes,
    TrendingUp,
    ClipboardList,
    ArrowRight,
    CheckCircle2,
    Layers,
    Clock,
    RefreshCw
} from "lucide-react";

const FeaturePage = () => {

    const features = [
        {
            icon: Package,
            title: "Product Management",
            description:
                "Create, update and organize your products. Keep product names, categories, prices and quantities organized in one place.",
            benefits: [
                "Add and update products",
                "Organize product categories",
                "Manage product quantities"
            ]
        },
        {
            icon: ShoppingCart,
            title: "Sales Management",
            description:
                "Record customer purchases, manage transactions and automatically update your inventory when a sale is completed.",
            benefits: [
                "Create sales transactions",
                "Automatically deduct stock",
                "Cancel sales and restore stock"
            ]
        },
        {
            icon: BarChart3,
            title: "Business Analytics",
            description:
                "Get a clearer understanding of your business through revenue statistics and inventory insights.",
            benefits: [
                "Monitor revenue",
                "View sales performance",
                "Analyze inventory status"
            ]
        },
        {
            icon: ShieldCheck,
            title: "Secure Authentication",
            description:
                "Protect your account with authentication and ensure users can access their own business information.",
            benefits: [
                "Secure login and registration",
                "Protected dashboard access",
                "User-specific business data"
            ]
        },
        {
            icon: ClipboardList,
            title: "Inventory Monitoring",
            description:
                "Keep track of your stock levels and quickly identify products that need attention.",
            benefits: [
                "In Stock monitoring",
                "Low Stock identification",
                "Out of Stock tracking"
            ]
        },
        {
            icon: RefreshCw,
            title: "Automatic Stock Updates",
            description:
                "Keep your inventory synchronized with sales. Stock quantities update when transactions are completed or cancelled.",
            benefits: [
                "Automatic quantity deduction",
                "Stock restoration on cancellation",
                "Updated stock status"
            ]
        }
    ];

    const benefits = [
        {
            icon: Clock,
            title: "Save Time",
            description:
                "Manage products and sales from one centralized dashboard."
        },
        {
            icon: Layers,
            title: "Stay Organized",
            description:
                "Keep your inventory and transactions structured and accessible."
        },
        {
            icon: TrendingUp,
            title: "Make Better Decisions",
            description:
                "Use sales and inventory insights to understand your business."
        }
    ];

    return (
        <div className="min-h-screen bg-white text-gray-900">

            {/* Hero */}
            <section className="bg-[#F7FAF8] relative overflow-hidden">

                <div className="absolute top-0 right-0 w-96 h-96 bg-[#145C48]/10 rounded-full blur-3xl" />

                <div className="max-w-7xl mx-auto px-6 lg:px-8 py-24 md:py-32 text-center relative z-10">

                    <span className="inline-flex items-center gap-2 bg-[#E8F7F0] text-[#145C48] px-4 py-2 rounded-full text-sm font-semibold">
                        <Boxes size={16} />
                        StockPilot Features
                    </span>

                    <h1 className="text-4xl md:text-6xl font-bold tracking-tight leading-tight max-w-4xl mx-auto mt-7">
                        Everything you need to
                        <span className="text-[#145C48]"> manage smarter.</span>
                    </h1>

                    <p className="text-gray-500 text-lg max-w-2xl mx-auto mt-6 leading-relaxed">
                        From managing products to tracking sales and
                        monitoring business performance, StockPilot
                        brings your essential business tools together.
                    </p>

                    <div className="flex flex-wrap justify-center gap-4 mt-9">

                        <Link
                            to="/register"
                            className="inline-flex items-center gap-3 bg-[#145C48] text-white px-7 py-4 rounded-xl font-semibold hover:bg-[#104B3B] transition"
                        >
                            Get Started
                            <ArrowRight size={18} />
                        </Link>

                        <Link
                            to="/login"
                            className="px-7 py-4 rounded-xl border border-gray-200 font-semibold hover:bg-white transition"
                        >
                            Login
                        </Link>

                    </div>

                </div>
            </section>


            {/* Main Features */}
            <section className="py-24 px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="max-w-2xl mb-16">

                        <span className="text-sm font-bold text-[#145C48] uppercase tracking-widest">
                            What StockPilot Offers
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            Powerful tools for everyday operations.
                        </h2>

                        <p className="text-gray-500 mt-5 leading-relaxed">
                            Manage important parts of your business
                            without switching between different tools.
                        </p>

                    </div>


                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="group border border-gray-200 rounded-2xl p-8 hover:border-[#145C48]/40 hover:shadow-xl hover:-translate-y-1 transition duration-300"
                                >

                                    <div className="w-14 h-14 bg-[#E8F7F0] rounded-2xl flex items-center justify-center group-hover:bg-[#145C48] transition duration-300">
                                        <Icon
                                            size={26}
                                            className="text-[#145C48] group-hover:text-white transition"
                                        />
                                    </div>

                                    <h3 className="text-xl font-bold mt-7">
                                        {feature.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-7 mt-3">
                                        {feature.description}
                                    </p>

                                    <div className="border-t border-gray-100 mt-6 pt-5 space-y-3">

                                        {feature.benefits.map((benefit, i) => (
                                            <div
                                                key={i}
                                                className="flex items-center gap-3 text-sm text-gray-600"
                                            >
                                                <CheckCircle2
                                                    size={17}
                                                    className="text-[#145C48] shrink-0"
                                                />
                                                {benefit}
                                            </div>
                                        ))}

                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* Benefits */}
            <section className="bg-[#F7FAF8] py-24 px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-16">

                        <span className="text-sm font-bold text-[#145C48] uppercase tracking-widest">
                            Why StockPilot
                        </span>

                        <h2 className="text-3xl md:text-4xl font-bold mt-4">
                            Make business management simpler.
                        </h2>

                        <p className="text-gray-500 mt-5 leading-relaxed">
                            Spend less time managing scattered information
                            and more time understanding your business.
                        </p>

                    </div>


                    <div className="grid md:grid-cols-3 gap-10">

                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <div key={index} className="text-center">

                                    <div className="w-16 h-16 bg-white border border-gray-200 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                                        <Icon
                                            size={28}
                                            className="text-[#145C48]"
                                        />
                                    </div>

                                    <h3 className="text-xl font-bold mt-6">
                                        {benefit.title}
                                    </h3>

                                    <p className="text-gray-500 text-sm leading-7 mt-3 max-w-xs mx-auto">
                                        {benefit.description}
                                    </p>

                                </div>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* CTA */}
            <section className="px-6 lg:px-8 py-24">

                <div className="max-w-7xl mx-auto bg-[#145C48] rounded-3xl px-8 py-16 md:p-20 text-center relative overflow-hidden">

                    <div className="absolute -top-24 -right-24 w-72 h-72 bg-white/10 rounded-full blur-3xl" />

                    <div className="relative z-10">

                        <h2 className="text-3xl md:text-5xl font-bold text-white max-w-2xl mx-auto leading-tight">
                            Your business deserves better organization.
                        </h2>

                        <p className="text-white/70 mt-6 max-w-xl mx-auto leading-relaxed">
                            Start managing your products, sales and
                            inventory with StockPilot.
                        </p>

                        <Link
                            to="/register"
                            className="inline-flex items-center gap-3 bg-white text-[#145C48] px-8 py-4 rounded-xl font-bold mt-9 hover:bg-gray-100 transition"
                        >
                            Create Your Account
                            <ArrowRight size={19} />
                        </Link>

                    </div>

                </div>

            </section>


        </div>
    );
};

export default FeaturePage;