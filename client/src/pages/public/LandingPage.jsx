
import { Link } from "react-router-dom";
import {
    Package,
    BarChart3,
    ShoppingCart,
    ShieldCheck,
    ArrowRight,
    CheckCircle2,
    TrendingUp,
    ClipboardList,
} from "lucide-react";
import HeroSectionBg from "../../components/HeroSectionBg";
import SpecularBtn from "../../components/SpecularBtn";
import TiltCard from "../../components/TiltCard";
import StepsTimeline from "../../components/StepsTimeline";
import FinalCtaBanner from "../../components/FinalCtaBanner";

const LandingPage = () => {

const step = [
  {
    id: "1",
    number: "01",
    title: "Create your account",
    description: "Sign up and set up your business workspace.",
  },
  {
    id: "2",
    number: "02",
    title: "Add your products",
    description: "Organize your inventory and manage stock quantities.",
  },
  {
    id: "3",
    number: "03",
    title: "Track your business",
    description: "Record sales and monitor your business performance.",
  },
];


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

    return (
        <div className="dark:bg-[#050505] bg-[#f1f1f1] text-gray-900">


            {/* Hero Section */}
            <section className="relative overflow-hidden h-screen justify-center flex flex-col w-full bg-[#f1f1f1] dark:bg-[#050505]">

<div className="w-full h-200 absolute select-none">
  <HeroSectionBg
    color="#019c59"
    lineCount={49}
    thickness={0.4}
    softness={0}
    amplitude={1.4}
    distance={0.1}
    waves={2}
    speed={0.5}
    split={0}
    fray={0}
    angle={20}
    taper={0.6}
    brightness={1}
    parting={0}
    enableMouseInteraction
    fade={0}
    opacity={1}
    seed={4}
/>
</div>
                <div className="w-full mx-auto px-6 lg:px-8 py-28 flex justify-center gap-16">

                    <div className="relative z-10 flex flex-col items-center">
{/* 
                        <div className="inline-flex items-center gap-2 bg-[#E8F7F0] text-[#145C48] px-4 py-2 rounded-full text-sm font-semibold mb-7">
                            <span className="w-2 h-2 bg-[#145C48] rounded-full" />
                            Smarter inventory management
                        </div> */}

                        <h1 className="stockpilot text-[#050505] dark:text-[#f1f1f1] max-sm:leading-11 max-sm:mt-20 w-full sm:w-[80%] text-center text-5xl md:w-[58%] md:text-5xl lg:text-[3.8rem] font-bold leading-[1.1] tracking-tighter">
                            take control of your
                            <span className="bg-linear-to-tr from-[#019c59] to-[#006d3e] bg-clip-text text-transparent"> inventory</span>
                        </h1>

                        <p className="text-[#050505] dark:text-[#f1f1f1] text-md text-center font-light leading-relaxed mt-7 max-w-xl">
                            Manage products, track sales and understand your
                            business performance. all from one simple platform.
                        </p>

                        <div className="flex flex-wrap max-sm:flex-col items-center gap-4 mt-9">

                            <Link
                                to="/register"
                                className="flex items-center gap-3 group from-[#00b365] via-[#008048] via-65% to-[#005a33] bg-linear-to-tr text-white px-7 py-4 rounded-full font-light transition shadow-lg shadow-[#145C48]/20"
                            >
                                Get Started
                                <ArrowRight size={19} className="group-hover:-rotate-45 transition-all duration-300"/>
                            </Link>

                            <Link to="/features">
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
                                      Explore Feature
                                    </SpecularBtn>
                            </Link>

                        </div>

                        <div className="flex flex-wrap max-sm:flex-col max-sm:items-center gap-5 mt-9 text-sm text-gray-500">
                            <span className="flex items-center gap-2 font-light">
                                <CheckCircle2 size={15} className="text-[#019c59]" />
                                Easy to use
                            </span>
                            <span className="flex items-center gap-2 font-light">
                                <CheckCircle2 size={15} className="text-[#019c59]" />
                                Real-time stock tracking
                            </span>
                        </div>

                    </div>

                </div>
            </section>


            {/* Features */}
            <section className="py-24 px-6 h-full justify-center items-center flex flex-col lg:px-8 bg-[#f1f1f1] dark:bg-[#050505]">

                <div className="max-w-7xl mx-auto">

                    <div className="max-w-2xl mx-auto text-center mb-16">

                        <span className="text-sm font-light border rounded-full px-3 py-1 text-[#019c59]">
                            Features
                        </span>

                        <h2 className="text-4xl md:text-5xl text-[#050505] dark:text-[#f1f1f1] font-semibold mt-4">
                            Everything your business needs.
                        </h2>

                        <p className="text-gray-500 font-light text-sm mt-5 leading-relaxed">
                            Simplify your daily operations with tools designed
                            to keep your inventory and sales organized.
                        </p>

                    </div>
                    

                    <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <TiltCard
                                    key={index}
                                    tiltLimit={12}
                                                scale={1.03}
                                    effect="evade"
                                                spotlight={true}
                                    className="p-7 rounded-3xl glow-card dark:from-[#0A0909] dark:to-[#091f18] bg-linear-to-b from-[#f1f1f1] to-[#bbf0d1]"
                                >

                                    <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-6">
                                        <Icon className="text-[#019c59]" size={23} />
                                    </div>

                                    <h3 className="text-lg text-[#050505] dark:text-[#f1f1f1] font-semibold">
                                        {feature.title}
                                    </h3>

                                    <p className="dark:text-gray-400 text-gray-600 font-light text-sm pb-4 mt-3">
                                        {feature.description}
                                    </p>

                                </TiltCard>
                            );
                        })}

                    </div>

                </div>
            </section>


            {/* How it works */}
            <section id="how-it-works" className="py-40 bg-[#f1f1f1] dark:bg-[#050505] px-6 lg:px-8">

                <div className="max-w-7xl mx-auto">

                    <div className="text-center max-w-2xl mx-auto mb-16">
                        <span className="text-sm font-light border rounded-full px-3 py-1 text-[#019c59]">
                            Simple process
                        </span>

                        <h2 className="text-4xl md:text-5xl text-[#050505] dark:text-[#f1f1f1] font-semibold mt-4">
                            Get started in three steps.
                        </h2>

                        <p className="text-gray-500 font-light text-sm mt-5 leading-relaxed">
                            Start managing your business without complicated workflows.
                        </p>
                    </div>

                        <StepsTimeline milestones={step} />

                </div>
            </section>


            {/* CTA */}
           <section className="px-6 lg:px-8 py-24 dark:bg-[#050505]">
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

export default LandingPage;
