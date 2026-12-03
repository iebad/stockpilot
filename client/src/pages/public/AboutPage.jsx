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
    <div className="min-h-screen bg-[#F8FAF9] text-gray-800">

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-[#0D241D] px-6 py-24 text-white md:py-32">
        <div className="absolute -right-20 -top-20 h-80 w-80 rounded-full bg-[#145C48]/40 blur-3xl" />
        <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-[#145C48]/30 blur-3xl" />

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm text-green-100">
            <Boxes size={16} />
            About StockPilot
          </div>

          <h1 className="max-w-3xl text-4xl font-bold leading-tight md:text-6xl">
            A smarter way to manage your
            <span className="text-[#75D6AA]"> business inventory.</span>
          </h1>

          <p className="mt-7 max-w-2xl text-base leading-8 text-gray-300 md:text-lg">
            StockPilot brings product management, sales tracking, and inventory
            monitoring together in one organized platform. Our goal is to make
            everyday business management easier and more efficient.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/register"
              className="inline-flex items-center gap-2 rounded-xl bg-[#75D6AA] px-6 py-3 font-semibold text-[#0D241D] transition hover:bg-[#8DE5BD]"
            >
              Get Started
              <ArrowRight size={18} />
            </Link>

            <Link
              to="/features"
              className="rounded-xl border border-white/20 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
            >
              Explore Features
            </Link>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="px-6 py-20 md:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-14 md:grid-cols-2">

          <div>
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#145C48]">
              Who We Are
            </p>

            <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
              Helping businesses stay organized and in control.
            </h2>

            <p className="mt-6 leading-8 text-gray-600">
              Managing a business involves keeping track of products, handling
              sales, and making sure inventory stays up to date. When these
              tasks are scattered across different tools, staying organized
              becomes difficult.
            </p>

            <p className="mt-4 leading-8 text-gray-600">
              StockPilot is designed to bring these essential activities into
              one place. It gives business owners a clearer view of their
              inventory and sales, helping them manage daily operations with
              greater confidence.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 rounded-3xl bg-[#E1F3E9]" />

            <div className="relative rounded-3xl border border-gray-100 bg-white p-8 shadow-lg md:p-10">
              <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F7F0] text-[#145C48]">
                <Store size={32} />
              </div>

              <h3 className="text-2xl font-bold text-gray-900">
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
                      size={20}
                      className="shrink-0 text-[#16865F]"
                    />
                    <span className="text-sm font-medium text-gray-700">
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
      <section className="bg-[#E8F7F0] px-6 py-20">
        <div className="mx-auto max-w-4xl text-center">
          <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-white text-[#145C48] shadow-sm">
            <Target size={32} />
          </div>

          <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#145C48]">
            Our Mission
          </p>

          <h2 className="text-3xl font-bold leading-tight text-gray-900 md:text-4xl">
            Making business management simpler, one step at a time.
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-gray-600">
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
            <p className="mb-3 text-sm font-bold uppercase tracking-widest text-[#145C48]">
              What We Offer
            </p>

            <h2 className="text-3xl font-bold text-gray-900 md:text-4xl">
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
                  className="rounded-2xl border border-gray-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#A8DCC4] hover:shadow-lg"
                >
                  <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-[#E8F7F0] text-[#145C48]">
                    <Icon size={24} />
                  </div>

                  <h3 className="text-lg font-bold text-gray-900">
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

      {/* CTA Section */}
      <section className="px-6 pb-20">
        <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl bg-[#145C48] px-7 py-14 text-center text-white md:px-16 md:py-16">
          <h2 className="text-3xl font-bold md:text-4xl">
            Ready to take control of your inventory?
          </h2>

          <p className="mx-auto mt-5 max-w-xl leading-7 text-green-100">
            Bring your products, sales, and inventory together with StockPilot.
            Start organizing your business today.
          </p>

          <Link
            to="/register"
            className="mt-8 inline-flex items-center gap-2 rounded-xl bg-white px-6 py-3 font-semibold text-[#145C48] transition hover:bg-green-50"
          >
            Create Your Account
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

    </div>
  );
};

export default AboutPage;