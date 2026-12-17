import { Link } from "react-router-dom";
import {
    Package,
    ShoppingCart,
    BarChart3,
    ShieldCheck,
    TrendingUp,
    ClipboardList,
    ArrowRight,
    CheckCircle2,
    Layers,
    Clock,
    RefreshCw
} from "lucide-react";
import SpecularBtn from "../../components/SpecularBtn";
import FeaturesTimeline from "../../components/FeaturesTimeline";
import FinalCtaBanner from "../../components/FinalCtaBanner";

const FeaturePage = () => {

    const experienceData = [
  {
    id: "01",
    icon: Package,
    points : ["Add and update products","Organize product categories", "Manage product quantities"],
    title: "Product Management",
    description: "Create, update and organize your products. Keep product names, categories, prices and quantities organized in one place.",
  },
  {
    id: "02",
    icon: ShoppingCart,
    points : ["Create sales transactions","Automatically deduct stock", "Cancel sales and restore stock"],
    title: "Sales Management",
    description: "Record customer purchases, manage transactions and automatically update your inventory when a sale is completed.",
  },
  {
    id: "03",
    icon: BarChart3,
    points : ["Monitor revenue","View sales performance", "Analyze inventory status"],
    title: "Business Analytics",
    description: "Get a clearer understanding of your business through revenue statistics and inventory insights.",
  },
  {
    id: "04",
    icon: ShieldCheck,
    points : ["Secure login and registration","Protected dashboard access", "User-specific business data"],
    title: "Secure Authentication",
    description: "Protect your account with authentication and ensure users can access their own business information.",
  },
  {
    id: "05",
    icon: ClipboardList,
    points : ["In Stock monitoring","Low Stock identification", "Out of Stock tracking"],
    title: "Inventory Monitoring",
    description: "Keep track of your stock levels and quickly identify products that need attention.",
  },
  {
    id: "06",
    icon: RefreshCw,
    points : ["Automatic quantity deduction","Stock restoration on cancellation", "Updated stock status"],
    title: "Automatic Stock Updates",
    description: "Keep your inventory synchronized with sales. Stock quantities update when transactions are completed or cancelled.",
  },
 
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
        <div className="min-h-screen dark:bg-[#050505] bg-[#f1f1f1] text-gray-900">

            {/* Hero */}
            <section className="relative overflow-hidden">

                <div className="w-full mx-auto px-6 lg:px-8 py-28 flex justify-center items-center h-screen gap-16">

                    <div className="relative z-10 flex flex-col items-center">

                        <h1 className="stockpilot text-[#050505] dark:text-[#f1f1f1] max-sm:leading-11 max-sm:mt-20 w-full sm:w-[80%] text-center text-5xl md:w-[58%] md:text-5xl lg:text-[3.8rem] font-bold leading-[1.1] tracking-tighter">
                            everything you need to
                            <span className="bg-linear-to-tr from-[#019c59] to-[#006d3e] bg-clip-text text-transparent"> manage smarter</span>
                        </h1>

                        <p className="text-[#050505] dark:text-[#f1f1f1] text-md text-center font-light leading-relaxed mt-7 max-w-xl">
                            From managing products to tracking sales and
                            monitoring business performance, StockPilot
                            brings your essential business tools together
                        </p>

                        <div className="flex flex-wrap max-sm:flex-col items-center gap-4 mt-9">

                            <Link
                                to="/register"
                                className="flex items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                            >
                                Get Started
                                <ArrowRight size={19} className="group-hover:-rotate-45 transition-all duration-300"/>
                            </Link>

                            <Link to="/login">
                                    <SpecularBtn
                                      size="lg"
                                      radius={40}
                                      tint="#019c59"
                                      tintOpacity={0}
                                      textColor="#f1f1f1"
                                      lineColor="#019c59"
                                      baseColor="#dadada"
                                      intensity={2}
                                      idleIntensity={1}
                                      shineSize={5}
                                      shineFade={50}
                                      thickness={0.5}
                                      glow={1}
                                      followMouse={false}
                                      proximity={50}
                                      onClick={() => console.log('clicked')}
                                      className="text-[17px] dark:text-[#f1f1f1] text-[#019c59] hover:bg-[#019c591c] hover:transition-all hover:duration-300"
                                    >
                                      Login
                                    </SpecularBtn>
                            </Link>

                        </div>

                    </div>

                </div>
            </section>


            {/* Main Features */}
            <section className="py-24 px-6 lg:px-8">

                <FeaturesTimeline 
                data={experienceData}
                />

            </section>


            {/* Benefits */}
            <section className="py-24 px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-16">

                        <span className="text-sm font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
                            Why StockPilot
                        </span>

                        <h2 className="text-3xl text-[#050505] dark:text-[#f1f1f1] md:text-5xl font-semibold mt-4">
                            Make business management simpler.
                        </h2>

                        <p className="text-gray-500 mt-5 font-light leading-relaxed">
                            Spend less time managing scattered information
                            and more time understanding your business.
                        </p>

                    </div>


                    <div className="grid md:grid-cols-3 gap-10">

                        {benefits.map((benefit, index) => {
                            const Icon = benefit.icon;

                            return (
                                <div key={index} className="text-center">

                                    <div className="w-16 h-16 dark:bg-[#0f0f0f] bg-white border border-gray-200 dark:border-gray-800 rounded-2xl flex items-center justify-center mx-auto shadow-sm">
                                        <Icon
                                            size={28}
                                            className="text-[#019c59]"
                                        />
                                    </div>

                                    <h3 className="text-xl text-[#050505] dark:text-[#f1f1f1] font-bold mt-6">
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

            <FinalCtaBanner
              eyebrow="STOCKPILOT"
                heading="take control of your inventory."
                body="Manage products, track sales, and grow your business with StockPilot."
                primaryLabel="Get Started"
                primaryHref="/register"
                secondaryLabel="Explore Features"
                secondaryHref="/features"
                gradientColors={["#019c59", "#087443", "#052b20", "#050506"]}
            />

            </section>


        </div>
    );
};

export default FeaturePage;