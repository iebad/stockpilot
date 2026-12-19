import React from "react";
import { Link } from "react-router-dom";
import {
  Boxes,
  Package,
  ShoppingCart,
  BarChart3,
  Target,
  Eye,
  ArrowRight,
  CheckCircle2,
  Store,
} from "lucide-react";
import SpecularBtn from "../../components/SpecularBtn";
import FinalCtaBanner from "../../components/FinalCtaBanner";

const AboutPage = () => {
  const highlights = [
    {
      icon: Package,
      title: "Manage Products",
      description:
        "Keep your products organized with their prices, categories, and available quantities in one place.",
    },
    {
      icon: ShoppingCart,
      title: "Track Sales",
      description:
        "Record sales, manage transactions, and keep track of your business activity.",
    },
    {
      icon: BarChart3,
      title: "Understand Performance",
      description:
        "View revenue and business analytics to better understand how your store is performing.",
    },
    {
      icon: Eye,
      title: "Monitor Inventory",
      description:
        "Stay informed about stock levels and identify products that need your attention.",
    },
  ];

  const values = [
    "Simple and easy-to-use interface",
    "Organized product and sales management",
    "Clear inventory visibility",
    "Useful insights for better decisions",
  ];

  return (
    <div className="min-h-screen dark:bg-[#050505] bg-[#f1f1f1] text-gray-800">
                  {/* Hero */}
            <section className="relative overflow-hidden">

                <div className="w-full mx-auto px-6 lg:px-8 py-28 flex justify-center items-center h-screen gap-16">

                    <div className="relative z-10 flex flex-col items-center">

                        <h1 className="stockpilot text-[#050505] dark:text-[#f1f1f1] max-sm:leading-11 max-sm:mt-20 w-full sm:w-[80%] text-center text-5xl md:w-[58%] md:text-5xl lg:text-[3.8rem] font-bold leading-[1.1] tracking-tighter">
                            a smarter way to manage your
                            <span className="bg-linear-to-tr from-[#019c59] to-[#006d3e] bg-clip-text text-transparent"> business inventory</span>
                        </h1>

                        <p className="text-[#050505] dark:text-[#f1f1f1] text-md text-center font-light leading-relaxed mt-7 max-w-xl">
                          StockPilot brings product management, sales tracking, and inventory
                          monitoring together in one organized platform. Our goal is to make
                          everyday business management easier and more efficient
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
                                      Explore Features
                                    </SpecularBtn>
                            </Link>

                        </div>

                    </div>

                </div>
            </section>
 
      {/* About Section */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">

          <div>
            <span className="text-sm font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
              Who We Are
            </span>

            <h2 className="text-5xl font-semibold mt-5 leading-tight text-[#050505] dark:text-[#f1f1f1] md:text-5xl">
              Helping businesses stay organized and in control.
            </h2>

            <p className="mt-6 leading-8 text-gray-500">
              Managing a business involves keeping track of products, handling
              sales, and making sure inventory stays up to date. When these
              tasks are scattered across different tools, staying organized
              becomes difficult.
            </p>

            <p className="mt-4 leading-8 text-gray-500">
              StockPilot is designed to bring these essential activities into
              one place. It gives business owners a clearer view of their
              inventory and sales, helping them manage daily operations with
              greater confidence.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[#f1f1f1] dark:bg-[#050505] dark:shadow-gray-900 shadow-2xl" />

            <div className="relative rounded-3xl border border-gray-100 dark:border-gray-900 dark:bg-[#0f0f0f] bg-white p-8 md:p-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl dark:bg-[#050505] bg-[#f1f1f1] text-[#019c59]">
                <Store size={32} />
              </div>

              <h3 className="text-2xl font-bold text-[#050505] dark:text-[#f1f1f1]">
                Everything in one place.
              </h3>

              <p className="mt-3 leading-7 text-gray-500">
                From adding products to recording sales, StockPilot helps you
                keep important business information organized and accessible.
              </p>

              <div className="mt-8 space-y-4">
                {values.map((value, index) => (
                  <div key={index} className="flex items-center gap-3">
                    <CheckCircle2
                      size={15}
                      className="shrink-0 text-[#019c59]"
                    />
                    <span className="text-sm font-light text-gray-500">
                      {value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Mission Section */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">


          <span className="text-sm font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
            Our Mission
          </span>


          <h2 className="text-3xl font-semibold mt-5 leading-tight dark:text-[#f1f1f1] text-[#050505] md:text-5xl">
            Making business management simpler, one step at a time.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-500">
            We believe managing inventory and sales should not be complicated.
            StockPilot aims to provide a straightforward platform that helps
            business owners spend less time organizing information and more
            time focusing on their business.
          </p>
        </div>
      </section>

      {/* What StockPilot Offers */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto max-w-6xl">

          <div className="mx-auto mb-14 max-w-2xl text-center">

          <span className="text-sm font-normal text-[#019c59] border py-1 px-3 rounded-full border-[#019c59]">
              What We Offer
          </span>

            <h2 className="text-3xl mt-5 font-semibold dark:text-[#f1f1f1] text-[#050505] md:text-5xl">
              Everything you need to stay organized.
            </h2>

            <p className="mt-4 leading-7 text-gray-500">
              Essential tools designed to help you manage your daily business
              activities from a single dashboard.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="rounded-2xl border dark:border-gray-800 dark:bg-[#0f0f0f] border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 dark:hover:border-gray-600 hover:border-[#A8DCC4] hover:shadow-lg"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl dark:bg-[#050505] bg-[#f1f1f1] text-[#019c59]">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold dark:text-[#f1f1f1] text-[#050505]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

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

export default AboutPage;